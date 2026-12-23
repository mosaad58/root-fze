# Microsoft 365 contact form

The contact endpoint is POST /api/inquiry. It validates field lengths, email and service choice; applies a honeypot and a bounded in-memory rate limit; and uses OAuth client credentials for Microsoft Graph. The recipient is fixed server-side. No submission data is logged or stored by the app.

Preview Railway environment (or CONTACT_PREVIEW_MODE=true) validates requests but never sends an email; its response is explicitly marked preview.

Before production activation, an authorized Microsoft 365 administrator must provision an Entra application and grant scoped permission to send only from the required mailbox. Do not grant tenant-wide mailbox access unnecessarily. Configure GRAPH_TENANT_ID, GRAPH_CLIENT_ID, GRAPH_CLIENT_SECRET in Railway's secure server-side variables. GRAPH_SENDER and CONTACT_RECIPIENT default to info@rootae.com. Never commit a secret. Confirm mailbox-scoped access using Microsoft Exchange Online application RBAC or another supported scoped approach; test mail receipt using an authorized test inquiry before promoting the contact form. Microsoft Graph 202 means accepted for processing, not delivery confirmation.

Production remains unavailable for submissions if credentials are missing. Add operational monitoring and stronger anti-abuse controls if form traffic grows.
