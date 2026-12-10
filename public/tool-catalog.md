# Complete MCP tool catalog

Generated from HackerOne's published API documentation during build. Counts: 21 Hacker API operations, 152 Customer API operations, and 25 convenience tools.

Customer API operations use the configured HackerOne API credentials and only work when that account/token has the required Customer API permissions. The MCP does not grant program or organization access.

## Hacker API operations

| MCP tool | API operation |
|---|---|
| `hacker_get_hacktivity` | `GET /hackers/hacktivity` |
| `hacker_get_reports` | `GET /hackers/me/reports` |
| `hacker_create_report` | `POST /hackers/reports` |
| `hacker_get_report` | `GET /hackers/reports/{id}` |
| `hacker_get_balance` | `GET /hackers/payments/balance` |
| `hacker_get_earnings` | `GET /hackers/payments/earnings` |
| `hacker_get_payouts` | `GET /hackers/payments/payouts` |
| `hacker_get_scope_exclusions` | `GET /hackers/programs/{handle}/scope_exclusions` |
| `hacker_get_structured_scopes` | `GET /hackers/programs/{handle}/structured_scopes` |
| `hacker_get_weaknesses` | `GET /hackers/programs/{handle}/weaknesses` |
| `hacker_get_programs` | `GET /hackers/programs` |
| `hacker_get_program` | `GET /hackers/programs/{handle}` |
| `hacker_get_report_intent_attachments` | `GET /hackers/report_intents/{report_intent_id}/attachments` |
| `hacker_upload_report_intent_attachments` | `POST /hackers/report_intents/{report_intent_id}/attachments` |
| `hacker_delete_report_intent_attachment` | `DELETE /hackers/report_intents/{report_intent_id}/attachments/{id}` |
| `hacker_get_report_intents` | `GET /hackers/report_intents` |
| `hacker_create_report_intent` | `POST /hackers/report_intents` |
| `hacker_get_report_intent` | `GET /hackers/report_intents/{id}` |
| `hacker_update_report_intent` | `PATCH /hackers/report_intents/{id}` |
| `hacker_delete_report_intent` | `DELETE /hackers/report_intents/{id}` |
| `hacker_submit_report_intent` | `POST /hackers/report_intents/{id}/submit` |

## Customer API operations

| MCP tool | API operation | Description |
|---|---|---|
| `customer_get_activities_id` | `GET /activities/{id}` | Get Activity |
| `customer_get_analytics` | `GET /analytics` | Get Analytics Data |
| `customer_get_credentials` | `GET /credentials` | Get Credentials |
| `customer_post_credentials` | `POST /credentials` | Create a Credential |
| `customer_put_credentials_id` | `PUT /credentials/{id}` | Update a Credential |
| `customer_put_credentials_id_assign` | `PUT /credentials/{id}/assign` | Assign a Credential |
| `customer_delete_credentials_id` | `DELETE /credentials/{id}/` | Delete a Credential |
| `customer_put_credentials_id_revoke` | `PUT /credentials/{id}/revoke` | Revoke a Credential |
| `customer_post_email` | `POST /email` | Send email |
| `customer_post_hai_chat_completions` | `POST /hai/chat/completions` | Create Completion (Preview) |
| `customer_get_hai_chat_completions_id` | `GET /hai/chat/completions/{id}` | Get Completions (Preview) |
| `customer_get_incremental_activities` | `GET /incremental/activities` | Query Activities |
| `customer_get_me_organizations` | `GET /me/organizations` | Get Your Organizations |
| `customer_get_me_programs` | `GET /me/programs` | Get Your Programs |
| `customer_post_organizations_organization_id_asset_imports` | `POST /organizations/{organization_id}/asset_imports` | Import assets with CSV file |
| `customer_get_organizations_organization_id_asset_imports_asset_import_id` | `GET /organizations/{organization_id}/asset_imports/{asset_import_id}` | Retrieve an assets import |
| `customer_post_organizations_organization_id_asset_screenshots` | `POST /organizations/{organization_id}/asset_screenshots` | Attach screenshot to asset |
| `customer_get_organizations_organization_id_asset_tag_categories` | `GET /organizations/{organization_id}/asset_tag_categories` | Get All Asset Tag Categories |
| `customer_post_organizations_organization_id_asset_tag_categories` | `POST /organizations/{organization_id}/asset_tag_categories` | Create Asset Tag Category |
| `customer_get_organizations_organization_id_asset_tags` | `GET /organizations/{organization_id}/asset_tags` | Get All Asset Tags |
| `customer_post_organizations_organization_id_asset_tags` | `POST /organizations/{organization_id}/asset_tags` | Create Asset Tag |
| `customer_get_organizations_organization_id_assets_asset_id_ports` | `GET /organizations/{organization_id}/assets/{asset_id}/ports` | List asset ports |
| `customer_post_organizations_organization_id_assets_asset_id_ports` | `POST /organizations/{organization_id}/assets/{asset_id}/ports` | Create asset port |
| `customer_delete_organizations_organization_id_assets_asset_id_ports_id` | `DELETE /organizations/{organization_id}/assets/{asset_id}/ports/{id}` | Delete asset port |
| `customer_get_organizations_organization_id_assets_asset_id_reachability` | `GET /organizations/{organization_id}/assets/{asset_id}/reachability` | Get Asset Reachability Status |
| `customer_post_organizations_organization_id_assets_asset_id_reachability_check` | `POST /organizations/{organization_id}/assets/{asset_id}/reachability/check` | Check Asset Reachability |
| `customer_get_organizations_organization_id_assets_asset_id_scanner` | `GET /organizations/{organization_id}/assets/{asset_id}/scanner` | Get asset scanner configuration |
| `customer_patch_organizations_organization_id_assets_asset_id_scanner` | `PATCH /organizations/{organization_id}/assets/{asset_id}/scanner` | Update asset scanner configuration |
| `customer_post_organizations_organization_id_assets_asset_id_scopes` | `POST /organizations/{organization_id}/assets/{asset_id}/scopes` | Add asset to scope |
| `customer_put_organizations_organization_id_assets_asset_id_scopes_id` | `PUT /organizations/{organization_id}/assets/{asset_id}/scopes/{id}` | Update asset scope |
| `customer_post_organizations_organization_id_assets_asset_id_scopes_archive` | `POST /organizations/{organization_id}/assets/{asset_id}/scopes/archive` | Archive asset scopes |
| `customer_get_organizations_organization_id_assets_asset_id` | `GET /organizations/{organization_id}/assets/{asset_id}` | Get Asset |
| `customer_put_organizations_organization_id_assets_asset_id` | `PUT /organizations/{organization_id}/assets/{asset_id}` | Update Asset |
| `customer_get_organizations_organization_id_assets` | `GET /organizations/{organization_id}/assets` | Get All Assets |
| `customer_post_organizations_organization_id_assets` | `POST /organizations/{organization_id}/assets` | Create Asset |
| `customer_post_organizations_organization_id_assets_archive` | `POST /organizations/{organization_id}/assets/archive` | Archive Assets |
| `customer_get_organizations_id_audit_log` | `GET /organizations/{id}/audit_log` | Get Audit Log |
| `customer_get_organizations_organization_id_automations` | `GET /organizations/{organization_id}/automations` | Get All Automations |
| `customer_post_organizations_organization_id_automations` | `POST /organizations/{organization_id}/automations` | Create Automation |
| `customer_get_organizations_organization_id_automations_automation_id` | `GET /organizations/{organization_id}/automations/{automation_id}` | Get Automation |
| `customer_patch_organizations_organization_id_automations_automation_id` | `PATCH /organizations/{organization_id}/automations/{automation_id}` | Update Automation |
| `customer_get_organizations_organization_id_automations_automation_id_runs` | `GET /organizations/{organization_id}/automations/{automation_id}/runs` | Get All Automation Runs |
| `customer_post_organizations_organization_id_automations_automation_id_runs` | `POST /organizations/{organization_id}/automations/{automation_id}/runs` | Trigger Automation |
| `customer_get_organizations_organization_id_automations_automation_id_runs_run_id` | `GET /organizations/{organization_id}/automations/{automation_id}/runs/{run_id}` | Get Automation Run |
| `customer_get_organizations_organization_id_automations_automation_id_runs_run_id_logs` | `GET /organizations/{organization_id}/automations/{automation_id}/runs/{run_id}/logs` | Get Automation Run Logs |
| `customer_get_organizations_organization_id_eligibility_settings` | `GET /organizations/{organization_id}/eligibility_settings` | Get All Eligibility Settings |
| `customer_get_organizations_organization_id_eligibility_settings_id` | `GET /organizations/{organization_id}/eligibility_settings/{id}` | Get Eligibility Setting |
| `customer_get_organizations_organization_id_findings_workboards` | `GET /organizations/{organization_id}/findings/workboards` | Get All Workboards |
| `customer_post_organizations_organization_id_findings_workboards` | `POST /organizations/{organization_id}/findings/workboards` | Create Workboard |
| `customer_get_organizations_organization_id_findings_workboards_id` | `GET /organizations/{organization_id}/findings/workboards/{id}` | Get Workboard |
| `customer_patch_organizations_organization_id_findings_workboards_id` | `PATCH /organizations/{organization_id}/findings/workboards/{id}` | Update Workboard |
| `customer_delete_organizations_organization_id_findings_workboards_id` | `DELETE /organizations/{organization_id}/findings/workboards/{id}` | Delete Workboard |
| `customer_get_organizations_organization_id_findings_workboards_workboard_id_views` | `GET /organizations/{organization_id}/findings/workboards/{workboard_id}/views` | Get All Views |
| `customer_post_organizations_organization_id_findings_workboards_workboard_id_views` | `POST /organizations/{organization_id}/findings/workboards/{workboard_id}/views` | Create View |
| `customer_get_organizations_organization_id_findings_workboards_workboard_id_views_id` | `GET /organizations/{organization_id}/findings/workboards/{workboard_id}/views/{id}` | Get View |
| `customer_patch_organizations_organization_id_findings_workboards_workboard_id_views_id` | `PATCH /organizations/{organization_id}/findings/workboards/{workboard_id}/views/{id}` | Update View |
| `customer_delete_organizations_organization_id_findings_workboards_workboard_id_views_id` | `DELETE /organizations/{organization_id}/findings/workboards/{workboard_id}/views/{id}` | Delete View |
| `customer_get_organizations_organization_id_findings_workboards_workboard_id_views_view_id_reports` | `GET /organizations/{organization_id}/findings/workboards/{workboard_id}/views/{view_id}/reports` | Get View Reports |
| `customer_get_organizations_organization_id_inboxes` | `GET /organizations/{organization_id}/inboxes` | Get All Inboxes |
| `customer_get_organizations_organization_id_pending_invitations` | `GET /organizations/{organization_id}/pending_invitations` | Get Pending Invitations |
| `customer_post_organizations_organization_id_invitations` | `POST /organizations/{organization_id}/invitations` | Create An Invitation |
| `customer_get_organizations_organization_id_groups_id` | `GET /organizations/{organization_id}/groups/{id}` | Get Group |
| `customer_put_organizations_organization_id_groups_id` | `PUT /organizations/{organization_id}/groups/{id}` | Update Group |
| `customer_get_organizations_organization_id_groups` | `GET /organizations/{organization_id}/groups` | Get All Groups |
| `customer_post_organizations_organization_id_groups` | `POST /organizations/{organization_id}/groups` | Create Group |
| `customer_get_organizations_organization_id_members` | `GET /organizations/{organization_id}/members` | Get All Members |
| `customer_get_organizations_organization_id_members_id` | `GET /organizations/{organization_id}/members/{id}` | Get Member |
| `customer_put_organizations_organization_id_members_id` | `PUT /organizations/{organization_id}/members/{id}` | Update Member |
| `customer_delete_organizations_organization_id_members_id` | `DELETE /organizations/{organization_id}/members/{id}` | Remove Member |
| `customer_get_organizations_organization_id_programs` | `GET /organizations/{organization_id}/programs` | Get All Programs |
| `customer_get_programs_id_allowed_reporters_allowed_reporter_id_activities` | `GET /programs/{id}/allowed_reporters/{allowed_reporter_id}/activities` | Get Allowed Reporter Activities |
| `customer_get_programs_id_allowed_reporters_allowed_reporter_id_username_history` | `GET /programs/{id}/allowed_reporters/{allowed_reporter_id}/username_history` | Get Allowed Reporter username history |
| `customer_get_programs_id_allowed_reporters` | `GET /programs/{id}/allowed_reporters` | Get Allowed Reporters |
| `customer_get_programs_id_allowed_reporters_history` | `GET /programs/{id}/allowed_reporters_history` | Get Allowed Reporters History |
| `customer_get_programs_id_audit_log` | `GET /programs/{id}/audit_log` | Get Audit Log |
| `customer_get_programs_id_billing_balance` | `GET /programs/{id}/billing/balance` | Get Your Programs Balance |
| `customer_get_programs_id_billing_transactions` | `GET /programs/{id}/billing/transactions` | Get Payment Transactions |
| `customer_post_programs_id_bounties` | `POST /programs/{id}/bounties` | Award Bounty |
| `customer_get_programs_id_bounty_table` | `GET /programs/{id}/bounty_table` | Get Bounty Table |
| `customer_get_programs_id_campaigns` | `GET /programs/{id}/campaigns` | Get All Campaigns |
| `customer_post_programs_id_campaigns` | `POST /programs/{id}/campaigns` | Create Campaign |
| `customer_get_programs_program_id_campaigns_id` | `GET /programs/{program_id}/campaigns/{id}` | Get Campaign |
| `customer_patch_programs_program_id_campaigns_id` | `PATCH /programs/{program_id}/campaigns/{id}` | Update Campaign |
| `customer_post_programs_program_id_campaigns_id_launch` | `POST /programs/{program_id}/campaigns/{id}/launch` | Launch Campaign |
| `customer_post_programs_program_id_campaigns_id_end_prematurely` | `POST /programs/{program_id}/campaigns/{id}/end_prematurely` | End Campaign Prematurely |
| `customer_get_programs_id_common_responses` | `GET /programs/{id}/common_responses` | Get Common Responses |
| `customer_get_programs_program_id_credential_inquiries_credential_inquiry_id_credential_inquiry_responses` | `GET /programs/{program_id}/credential_inquiries/{credential_inquiry_id}/credential_inquiry_responses` | Get Credential Inquiry Responses |
| `customer_delete_programs_program_id_credential_inquiries_credential_inquiry_id_credential_inquiry_responses_id` | `DELETE /programs/{program_id}/credential_inquiries/{credential_inquiry_id}/credential_inquiry_responses/{id}` | Delete Credential Inquiry Response |
| `customer_get_programs_id_credential_inquiries` | `GET /programs/{id}/credential_inquiries` | Get Credential Inquiries |
| `customer_post_programs_id_credential_inquiries` | `POST /programs/{id}/credential_inquiries` | Create a Credential Inquiry |
| `customer_put_programs_program_id_credential_inquiries_id` | `PUT /programs/{program_id}/credential_inquiries/{id}` | Update Credential Inquiry |
| `customer_delete_programs_program_id_credential_inquiries_id` | `DELETE /programs/{program_id}/credential_inquiries/{id}` | Delete Credential Inquiry |
| `customer_get_programs_id_cve_requests` | `GET /programs/{id}/cve_requests` | Get all CVE Requests |
| `customer_post_programs_id_cve_requests` | `POST /programs/{id}/cve_requests` | Create a CVE Request |
| `customer_get_programs_id_hacker_invitations` | `GET /programs/{id}/hacker_invitations` | Get Hacker Invitations |
| `customer_post_programs_id_hacker_invitations` | `POST /programs/{id}/hacker_invitations` | Invite Hackers to Program |
| `customer_get_programs_id_members` | `GET /programs/{id}/members` | Get Program Members |
| `customer_post_programs_id_notify_external_platform` | `POST /programs/{id}/notify_external_platform` | Notify External Platform |
| `customer_post_programs_id_policy_attachments` | `POST /programs/{id}/policy_attachments` | Upload Policy Attachments |
| `customer_put_programs_id_policy` | `PUT /programs/{id}/policy` | Update Policy |
| `customer_get_programs_id_reporters` | `GET /programs/{id}/reporters` | Get Reporters |
| `customer_get_programs_id_scope_exclusions` | `GET /programs/{id}/scope_exclusions` | Get Scope Exclusions |
| `customer_post_programs_id_scope_exclusions` | `POST /programs/{id}/scope_exclusions` | Create Scope Exclusion |
| `customer_put_programs_program_id_scope_exclusions_id` | `PUT /programs/{program_id}/scope_exclusions/{id}` | Update Scope Exclusion |
| `customer_delete_programs_program_id_scope_exclusions_id` | `DELETE /programs/{program_id}/scope_exclusions/{id}` | Delete Scope Exclusion |
| `customer_get_programs_id_structured_scopes` | `GET /programs/{id}/structured_scopes` | Get Structured Scopes |
| `customer_get_programs_id_swag` | `GET /programs/{id}/swag` | Get Awarded Swag |
| `customer_put_programs_program_id_swag_id` | `PUT /programs/{program_id}/swag/{id}` | Mark Swag as Sent |
| `customer_post_programs_id_team_messages` | `POST /programs/{id}/team_messages` | Send Messages to Hackers |
| `customer_get_programs_id_thanks` | `GET /programs/{id}/thanks` | Get Thanks to Hackers |
| `customer_get_programs_id_integrations` | `GET /programs/{id}/integrations` | Get Integrations |
| `customer_get_programs_id_triage_reviews` | `GET /programs/{id}/triage_reviews` | Get Triage Reviews |
| `customer_get_programs_id_weaknesses` | `GET /programs/{id}/weaknesses` | Get Weaknesses |
| `customer_get_programs_id` | `GET /programs/{id}` | Get Program |
| `customer_post_reports_id_activities` | `POST /reports/{id}/activities` | Create Comment |
| `customer_put_reports_id_assignee` | `PUT /reports/{id}/assignee` | Update Assignee |
| `customer_post_reports_attachments` | `POST /reports/attachments` | Upload Attachments |
| `customer_delete_reports_report_id_attachments` | `DELETE /reports/{report_id}/attachments` | Delete Attachments |
| `customer_post_reports_id_bounties` | `POST /reports/{id}/bounties` | Award Bounty |
| `customer_put_reports_id_ineligible_for_bounty` | `PUT /reports/{id}/ineligible_for_bounty` | Mark as Ineligible for Bounty |
| `customer_get_reports_id_bounty_suggestions` | `GET /reports/{id}/bounty_suggestions` | List bounty suggestions |
| `customer_post_reports_id_bounty_suggestions` | `POST /reports/{id}/bounty_suggestions` | Create bounty suggestion |
| `customer_put_reports_id_close_comments` | `PUT /reports/{id}/close_comments` | Close Comments |
| `customer_post_reports_id_custom_field_values` | `POST /reports/{id}/custom_field_values` | Manage Custom Field Values |
| `customer_put_reports_id_cves` | `PUT /reports/{id}/cves` | Update CVEs |
| `customer_post_reports_id_disclosure_requests` | `POST /reports/{id}/disclosure_requests` | Update Disclosure Request |
| `customer_delete_reports_id_disclosure_requests` | `DELETE /reports/{id}/disclosure_requests` | Cancel Disclosure Request |
| `customer_post_reports_id_inboxes` | `POST /reports/{id}/inboxes` | Update inboxes |
| `customer_post_reports_id_participants` | `POST /reports/{id}/participants` | Add participant |
| `customer_get_reports_id_pdf` | `GET /reports/{id}/pdf` | Generate PDF |
| `customer_put_reports_id_redact` | `PUT /reports/{id}/redact` | Redact report |
| `customer_post_reports_id_escalate` | `POST /reports/{id}/escalate` | Escalate Report |
| `customer_delete_reports_id_escalate` | `DELETE /reports/{id}/escalate` | Remove Escalation |
| `customer_put_reports_id_report_tags` | `PUT /reports/{id}/report_tags` | Update Report Tags |
| `customer_post_reports_id_retests` | `POST /reports/{id}/retests` | Request Retest |
| `customer_post_reports_id_retests_approve` | `POST /reports/{id}/retests/approve` | Approve Retest |
| `customer_post_reports_id_retests_reject` | `POST /reports/{id}/retests/reject` | Reject Retest |
| `customer_delete_reports_id_retests_cancel` | `DELETE /reports/{id}/retests/cancel` | Cancel Retest |
| `customer_post_reports_id_severities` | `POST /reports/{id}/severities` | Update Severity |
| `customer_post_reports_id_state_changes` | `POST /reports/{id}/state_changes` | Change State |
| `customer_put_reports_id_structured_scope` | `PUT /reports/{id}/structured_scope` | Update Structured Scope |
| `customer_post_reports_id_summaries` | `POST /reports/{id}/summaries` | Add Summary |
| `customer_post_reports_id_swags` | `POST /reports/{id}/swags` | Award Swag |
| `customer_put_reports_id_title` | `PUT /reports/{id}/title` | Update Title |
| `customer_put_reports_id_transfer` | `PUT /reports/{id}/transfer` | Transfer Report |
| `customer_put_reports_id_weakness` | `PUT /reports/{id}/weakness` | Update Weakness |
| `customer_get_reports` | `GET /reports` | Get All Reports |
| `customer_post_reports` | `POST /reports` | Create Report |
| `customer_get_reports_id` | `GET /reports/{id}` | Get Report |
| `customer_post_reports_id_issue_tracker_reference_id` | `POST /reports/{id}/issue_tracker_reference_id` | Update Reference |
| `customer_get_users_username` | `GET /users/{username}` | Get User |
| `customer_get_user_by_id_id` | `GET /user_by_id/{id}` | Get User By ID |

## Convenience tools

| MCP tool | Description |
|---|---|
| `search_reports` | Search and filter Hacker API reports |
| `get_report` | Get enriched Hacker API report details |
| `get_report_with_conversation` | Get a report and its conversation |
| `get_report_activities` | Get report activity timeline |
| `list_programs` | List accessible programs |
| `get_program_details` | Get program policy and response details |
| `get_program_scope` | Get program scope |
| `get_program_scope_exclusions` | Get scope exclusions |
| `get_program_weaknesses` | Get accepted weaknesses |
| `get_earnings` | Get earnings history |
| `get_payouts` | Get payout history |
| `get_hacker_profile` | Get available hacker identity and reputation metrics |
| `get_balance` | Get unpaid bounty balance |
| `analyze_report_patterns` | Analyze report outcomes and trends |
| `search_disclosed_reports` | Search public disclosed reports |
| `list_report_intents` | List Report Assistant drafts |
| `get_report_intent` | Get a Report Assistant draft |
| `list_report_intent_attachments` | List draft attachments |
| `submit_report` | Submit a report through the Hacker API |
| `create_report_intent` | Create a Report Assistant draft |
| `update_report_intent` | Update a Report Assistant draft |
| `submit_report_intent` | Submit a ready Report Assistant draft |
| `delete_report_intent` | Delete a Report Assistant draft |
| `upload_report_intent_attachments` | Upload draft attachments |
| `delete_report_intent_attachment` | Delete a draft attachment |
