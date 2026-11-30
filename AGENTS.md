<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules
- Editable site content (pillars, placeholder projects, experiences) lives in src/lib/content.ts; pages read from it so real content can be swapped in one place.
- Work galleries read image and alt-text arrays from shared editable site content; a reusable dialog supplies photo navigation without requiring a network request or account.
- Member-only pages live under the managed client-only authenticated layout; private reads and writes use authenticated server functions with owner-scoped RLS.
- Vendor products use Shopify's vendor field and the existing bag/checkout; the approved vendor directory is managed separately from private applications.
- Member sign-in destinations allow only active member pages and fall back to the account page; removed features must not remain redirect targets.
- Legal pages share a reading layout and editable content in src/lib/legal-content.ts so privacy and terms stay consistent without duplicating presentation.
