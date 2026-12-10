import { z } from "zod";
import { CUSTOMER_OPENAPI_SPEC, CUSTOMER_OPENAPI_OPERATION_COUNT } from "./customer-openapi.generated";
import { hackerOneApiRequest } from "./h1client";

type Register = (name: string, description: string, shape: Record<string,z.ZodTypeAny>, handler: (params:any)=>Promise<any>) => void;
const METHODS = ["get","post","put","patch","delete"] as const;

function resolveRef(value:any): any {
  if (!value?.$ref) return value;
  const parts=value.$ref.replace(/^#\//,"").split("/");
  let cur:any=CUSTOMER_OPENAPI_SPEC;
  for (const p of parts) cur=cur?.[p];
  if (cur === undefined) throw new Error(`Unresolvable OpenAPI reference: ${value.$ref}`);
  return cur;
}

function deref(schema:any, seen=new Set<string>()): any {
  if (!schema) return {};
  if (schema.$ref) {
    if (seen.has(schema.$ref)) throw new Error(`Circular OpenAPI schema reference: ${schema.$ref}`);
    const next = new Set(seen); next.add(schema.$ref);
    return deref(resolveRef(schema), next);
  }
  return schema;
}

function stableJson(value:any): string {
  if (value === null || typeof value !== "object") return JSON.stringify(value);
  if (Array.isArray(value)) return `[${value.map(stableJson).join(",")}]`;
  return `{${Object.keys(value).sort().map((key) => `${JSON.stringify(key)}:${stableJson(value[key])}`).join(",")}}`;
}

function strictBase64(value:string): boolean {
  if (!value || value.length % 4 !== 0) return false;
  if (!/^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$/.test(value)) return false;
  try { return Buffer.from(value, "base64").toString("base64") === value; }
  catch { return false; }
}

function applySharedConstraints(out:z.ZodTypeAny, s:any): z.ZodTypeAny {
  if (s.not) {
    const forbidden = zodFromSchema(s.not);
    out = out.refine((value:any) => !forbidden.safeParse(value).success, { message: "Value matches forbidden OpenAPI schema" });
  }
  if (s.nullable) out = out.nullable();
  return out;
}

function zodFromSchema(input:any): z.ZodTypeAny {
  const s:any = deref(input);

  if (s.allOf?.length) {
    const parts=s.allOf.map((x:any)=>zodFromSchema(x));
    let out:z.ZodTypeAny=parts[0] || z.any();
    for(let i=1;i<parts.length;i++) out=z.intersection(out,parts[i]);
    return applySharedConstraints(out,s);
  }
  if (s.oneOf?.length) {
    const variants=s.oneOf.map((x:any)=>zodFromSchema(x));
    let out:z.ZodTypeAny;
    if (variants.length === 1) out=variants[0];
    else {
      const union=z.union(variants as [z.ZodTypeAny,z.ZodTypeAny,...z.ZodTypeAny[]]);
      out=union.refine(
        (value:any)=>variants.filter((variant:z.ZodTypeAny)=>variant.safeParse(value).success).length===1,
        { message: "Value must match exactly one OpenAPI oneOf schema" }
      );
    }
    return applySharedConstraints(out,s);
  }
  if (s.anyOf?.length) {
    const variants=s.anyOf.map((x:any)=>zodFromSchema(x));
    const out:z.ZodTypeAny=variants.length===1?variants[0]:z.union(variants as [z.ZodTypeAny,z.ZodTypeAny,...z.ZodTypeAny[]]);
    return applySharedConstraints(out,s);
  }

  if (Array.isArray(s.enum) && s.enum.length) {
    const literals=s.enum.map((v:any)=>z.literal(v));
    const out:z.ZodTypeAny=literals.length===1?literals[0]:z.union(literals as [any,any,...any[]]);
    return applySharedConstraints(out,s);
  }

  let out:z.ZodTypeAny;
  switch(s.type) {
    case "integer":
    case "number": {
      let numberSchema:any=s.type==="integer"?z.number().int():z.number();
      if(typeof s.minimum==="number") numberSchema=s.exclusiveMinimum===true?numberSchema.gt(s.minimum):numberSchema.min(s.minimum);
      if(typeof s.maximum==="number") numberSchema=s.exclusiveMaximum===true?numberSchema.lt(s.maximum):numberSchema.max(s.maximum);
      if(typeof s.exclusiveMinimum==="number") numberSchema=numberSchema.gt(s.exclusiveMinimum);
      if(typeof s.exclusiveMaximum==="number") numberSchema=numberSchema.lt(s.exclusiveMaximum);
      if(typeof s.multipleOf==="number") numberSchema=numberSchema.multipleOf(s.multipleOf);
      out=numberSchema;
      break;
    }
    case "boolean": out=z.boolean(); break;
    case "array": {
      let arraySchema:any=z.array(zodFromSchema(s.items||{}));
      if(typeof s.minItems==="number") arraySchema=arraySchema.min(s.minItems);
      if(typeof s.maxItems==="number") arraySchema=arraySchema.max(s.maxItems);
      if(s.uniqueItems) arraySchema=arraySchema.refine(
        (values:any[])=>new Set(values.map(stableJson)).size===values.length,
        { message: "Array items must be unique" }
      );
      out=arraySchema;
      break;
    }
    case "object": {
      const shape:Record<string,z.ZodTypeAny>={};
      const required=new Set<string>(s.required||[]);
      for(const [k,v] of Object.entries<any>(s.properties||{})){
        if (v?.readOnly === true) continue;
        let child=zodFromSchema(v);
        if(v.description) child=child.describe(v.description);
        shape[k]=required.has(k)?child:child.optional();
      }
      let objectSchema:any=z.object(shape);
      if(s.additionalProperties===false) objectSchema=objectSchema.strict();
      else if(s.additionalProperties && typeof s.additionalProperties==="object") objectSchema=objectSchema.catchall(zodFromSchema(s.additionalProperties));
      else objectSchema=objectSchema.catchall(z.any()); // OpenAPI default is true.
      if(typeof s.minProperties==="number") objectSchema=objectSchema.refine(
        (value:Record<string,unknown>)=>Object.keys(value).length>=s.minProperties,
        { message: `Object must contain at least ${s.minProperties} properties` }
      );
      if(typeof s.maxProperties==="number") objectSchema=objectSchema.refine(
        (value:Record<string,unknown>)=>Object.keys(value).length<=s.maxProperties,
        { message: `Object must contain at most ${s.maxProperties} properties` }
      );
      out=objectSchema;
      break;
    }
    case "string": {
      if (s.format === "binary") {
        out=z.object({
          file_name: z.string().min(1),
          content_type: z.string().optional(),
          base64_data: z.string().refine(strictBase64,{message:"base64_data must be canonical Base64"}).describe("Base64-encoded file bytes"),
        }).strict();
        break;
      }
      let stringSchema:any=z.string();
      if(typeof s.minLength==="number") stringSchema=stringSchema.min(s.minLength);
      if(typeof s.maxLength==="number") stringSchema=stringSchema.max(s.maxLength);
      if(s.pattern) stringSchema=stringSchema.regex(new RegExp(s.pattern));
      switch(s.format){
        case undefined:
        case null:
        case "password":
          break;
        case "byte": stringSchema=stringSchema.base64(); break;
        case "date": stringSchema=stringSchema.date(); break;
        case "date-time": stringSchema=stringSchema.datetime({offset:true}); break;
        case "email": stringSchema=stringSchema.email(); break;
        case "uuid": stringSchema=stringSchema.uuid(); break;
        case "url":
        case "uri": stringSchema=stringSchema.url(); break;
        case "ipv4": stringSchema=stringSchema.ipv4(); break;
        case "ipv6": stringSchema=stringSchema.ipv6(); break;
        // OpenAPI explicitly allows custom/unrecognized formats to fall back
        // to the underlying type. Keep that standards-defined behavior.
        default: break;
      }
      out=stringSchema;
      break;
    }
    default: out=s.type?z.string():z.any();
  }
  return applySharedConstraints(out,s);
}

function toolName(method:string,path:string){
  const slug=path.replace(/[{}]/g,"").replace(/[^a-zA-Z0-9]+/g,"_").replace(/^_|_$/g,"").toLowerCase();
  return `customer_${method}_${slug}`.slice(0,120);
}

function resolveParameter(p:any){
  return p?.$ref ? resolveRef(p) : p;
}

function selectParameterSchema(p:any){
  if (p.schema) return p.schema;
  if (!p.content) return { type: p.type || "string" };
  const entries=Object.entries<any>(p.content);
  if (entries.length !== 1) {
    throw new Error(`Parameter ${p.name ?? "(unnamed)"} must define exactly one documented media type`);
  }
  return entries[0][1]?.schema ?? {};
}

function selectRequestBody(rb:any){
  if (!rb) return { contentType:"application/json", schema:undefined };
  const content=rb.content||{};
  const supported=["application/json","multipart/form-data"].filter((type)=>content[type]);
  if (supported.length !== 1) {
    throw new Error(`Request body must define exactly one supported media type (application/json or multipart/form-data); found ${supported.length}`);
  }
  const contentType=supported[0];
  return { contentType, schema:content[contentType]?.schema };
}

export function registerCustomerOpenApiTools(register:Register){
  let count=0;
  const usedToolNames=new Map<string,string>();
  for(const [path,item] of Object.entries<any>(CUSTOMER_OPENAPI_SPEC.paths||{})){
    for(const method of METHODS){
      const op=item?.[method]; if(!op) continue;
      count++;
      const shape:Record<string,z.ZodTypeAny>={};
      const parameterDefs=[...(item.parameters||[]),...(op.parameters||[])].map(resolveParameter);
      for(const p of parameterDefs){
        if(!p?.name) throw new Error(`OpenAPI parameter without a name on ${method.toUpperCase()} ${path}`);
        if(!["path","query"].includes(p.in)) {
          throw new Error(`Unsupported OpenAPI parameter location "${p.in}" on ${method.toUpperCase()} ${path}`);
        }
        let zs=zodFromSchema(selectParameterSchema(p));
        if(p.description) zs=zs.describe(p.description);
        shape[p.name]=p.required?zs:zs.optional();
      }
      const bodyParam=parameterDefs.find((p:any)=>p?.in==="body");
      if(bodyParam) throw new Error(`OpenAPI 3 request body must not be encoded as an in=body parameter on ${method.toUpperCase()} ${path}`);
      const rb=op.requestBody ? deref(op.requestBody) : undefined;
      const selectedBody=selectRequestBody(rb);
      const contentType=selectedBody.contentType;
      const bodySchema=selectedBody.schema;
      if(bodySchema){
        const resolved=deref(bodySchema);
        if(resolved.type==="object" && resolved.properties){
          const req=new Set<string>(resolved.required||[]);
          for(const [k,v] of Object.entries<any>(resolved.properties)){
            let zs=zodFromSchema(v);
            if(v.description) zs=zs.describe(v.description);
            shape[k]=(rb?.required||bodyParam?.required)&&req.has(k)?zs:zs.optional();
          }
        } else {
          shape.data=(rb?.required||bodyParam?.required)?zodFromSchema(bodySchema):zodFromSchema(bodySchema).optional();
        }
      }
      const name=toolName(method,path);
      const operationKey=`${method.toUpperCase()} ${path}`;
      const existing=usedToolNames.get(name);
      if(existing) throw new Error(`Customer MCP tool-name collision: ${name} maps both ${existing} and ${operationKey}`);
      usedToolNames.set(name,operationKey);
      const successResponse = Object.entries<any>(op.responses || {}).find(([status]) => /^2\d\d$/.test(status))?.[1];
      const responseContent = resolveRef(successResponse)?.content || {};
      const accept = Object.keys(responseContent)[0] || "application/json";
      // Keep tools/list compact enough for MCP clients that import the entire
      // catalog into an app manifest. Full endpoint documentation remains in
      // HackerOne's API docs; the tool name, short summary, and HTTP path retain
      // enough context for selection without repeating lengthy prose 152 times.
      const shortDescription=String(op.summary||op.description||"Customer API operation")
        .replace(/<[^>]*>/g," ")
        .replace(/\s+/g," ")
        .trim()
        .slice(0,180);
      const description=`${shortDescription}\n${method.toUpperCase()} ${path}`;
      register(name,description,shape,async(params:any)=>{
        let resolvedPath=path;
        const query:Record<string,any>={};
        for(const p of parameterDefs){
          if(p.in==="path"){
            if(params[p.name]===undefined) throw new Error(`Missing required path parameter ${p.name}`);
            resolvedPath=resolvedPath.replace(`{${p.name}}`,encodeURIComponent(String(params[p.name])));
          } else if(p.in==="query" && params[p.name]!==undefined) query[p.name]=params[p.name];
        }
        let body:any=undefined;
        if(bodySchema){
          const rs=deref(bodySchema);
          if(rs.type==="object" && rs.properties){
            body={};
            for(const k of Object.keys(rs.properties)) if(params[k]!==undefined) body[k]=params[k];
          } else body=params.data;
        }
        // Customer OpenAPI file endpoints are represented by exact schema fields.
        // Binary string inputs are transported as documented multipart form fields.
        if(contentType.startsWith("multipart/form-data")){
          const formFields:Record<string,string>={};
          const files:any[]=[];
          for(const [k,v] of Object.entries<any>(body||{})){
            if(v && typeof v==="object" && v.base64_data){
              files.push({field_name:k,file_name:v.file_name||"upload.bin",content_type:v.content_type,base64_data:v.base64_data});
            } else if(Array.isArray(v) && v.every(x=>x?.base64_data)){
              for(const x of v) files.push({field_name:k,file_name:x.file_name||"upload.bin",content_type:x.content_type,base64_data:x.base64_data});
            } else formFields[k]=typeof v==="string"?v:JSON.stringify(v);
          }
          return hackerOneApiRequest({method:method.toUpperCase() as any,path:resolvedPath,query,multipart_files:files,form_fields:formFields,accept});
        }
        return hackerOneApiRequest({method:method.toUpperCase() as any,path:resolvedPath,query,body,accept,content_type:contentType});
      });
    }
  }
  if(count!==CUSTOMER_OPENAPI_OPERATION_COUNT) throw new Error(`Registered ${count} Customer tools but generated spec declares ${CUSTOMER_OPENAPI_OPERATION_COUNT}`);
  return count;
}
