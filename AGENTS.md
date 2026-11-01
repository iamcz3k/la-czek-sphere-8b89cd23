<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

## App directory
- Keep the Playground catalog in a browser-safe static data module; never fabricate MCP endpoints or treat app-directory listings as confirmed servers.
- Preserve each user-listed catalog entry by its original ID, including repeats; distinguish hosted addresses, local setup, client guides and unverified discovery links.
- Use local brand SVGs where an official logo is available and a neutral name mark otherwise; unidentified brands must not inherit another app's logo.

## Release countdown
- Keep the GTA VI target and pure countdown calculation in a browser-safe module; hydrate the clock before ticking to avoid server/client mismatches, and treat date-only announcements as UTC date boundaries rather than promised unlock times.
