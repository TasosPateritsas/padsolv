# padsolv-info-forward

Cloudflare Email Routing can forward an address to one destination only. This Email Worker
forwards every message sent to `info@padsolv.com` to all three team inboxes.

- Recipients: the `FORWARD_TO` secret (comma-separated). Each address must be a verified
  destination under Email Routing → Destination addresses.
- Routing: the `info@padsolv.com` rule uses the action "Send to a Worker" → `padsolv-info-forward`.
- If every forward fails, the message is rejected, so the sender gets a bounce instead of silence.
- Logs: Workers & Pages → padsolv-info-forward → Logs.

The personal addresses (`dntolka@`, `pkaramailis@`, `apateritsas@`) are plain forwarding rules
in Email Routing and do not use this Worker.

Deploy: `cd workers/info-forward && npx wrangler deploy`
