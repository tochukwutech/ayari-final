# Welcome to your Lovable project

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Open your project in the [Lovable editor](https://lovable.dev) and keep building.

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: connect the project to GitHub and every change made in Lovable is committed straight to your repository.
- **Full ownership**: this code is yours. Push to your repository and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm install --legacy-peer-deps
npm run dev
```

Then open the address the terminal prints — this project is set to **`http://localhost:8080`**. Stop it with `Ctrl+C`.

If it says `Port 8080 is already in use`, something else on your computer has that address. Start it somewhere else instead:

```sh
npm run dev -- --port 3000
```

Then open `http://localhost:3000`.

Two notes from testing this folder end to end:

- Plain `npm install` fails on this project with an npm bug (`Cannot read properties of null (reading 'edgesOut')`). The `--legacy-peer-deps` flag above avoids it. If you have [bun](https://bun.sh), `bun install` works too.
- The `.env` file in this folder points the site at the live backend, so pages, photos and the Shop work as-is. Sign-in may not complete from `localhost` because the Google callback is registered for the site's web address — use the online preview for that.

## Deploying to Vercel

This project builds with Nitro's Vercel preset. In the Vercel project settings, add these variables for Production and Preview, then redeploy:

- `VITE_SUPABASE_URL` — Supabase project URL (public client configuration).
- `VITE_SUPABASE_PUBLISHABLE_KEY` — Supabase publishable/anon key (safe for the browser).
- `NITRO_SUPABASE_URL` — Supabase project URL for server routes.
- `NITRO_SUPABASE_PUBLISHABLE_KEY` — Supabase publishable/anon key for server authentication.
- `NITRO_SUPABASE_SERVICE_ROLE_KEY` — Supabase service role key for the server-only marketplace waitlist endpoint. Keep this secret; never use a `VITE_` prefix.

Set the same `VITE_` values for the Vercel build, since Vite embeds them in the public client. The three `NITRO_` values are runtime server settings. After deployment, test marketplace signup, account email signup/sign-in, shop products and checkout on the Vercel preview URL before assigning the production domain. Update the Supabase Auth site URL and redirect allowlist to include the Vercel production domain (and any preview URL needed for testing).

## Adding photos to a work gallery

Every work on the **Work** page has a "View gallery" button. The photos it shows
are held in code, in `src/lib/content.ts` — there is no upload button on the site.

Three steps:

1. **Put the photo file in `src/assets/`** — the same folder as the other photos
   (drag it into that folder in the Code Editor, or copy it there if you're working
   locally). JPG or PNG.
2. **Add an import line** near the top of `src/lib/content.ts`, alongside the others:
   ```ts
   import myPhoto from "@/assets/my-photo.jpg";
   ```
3. **Add the photo to that work's list** in `workGalleries` further down the file.
   The name in quotes is the work's slug — see the table below.
   ```ts
   "night-market-pop-up": [
     { image: experiences, alt: "People browsing racks at the pop-up" },
     { image: myPhoto, alt: "Guests at the closing night", caption: "Closing night" },
   ],
   ```

Save. The photo appears in that work's gallery straight away.

| Slug in `workGalleries` | Work it belongs to |
| --- | --- |
| `night-market-pop-up` | Night Market Pop-up |
| `season-campaign` | Season Campaign |
| `artist-capsule` | Artist Capsule |
| `limited-edition-drop` | Limited Edition Drop |
| `listening-session` | Listening Session |
| `opening-night` | Opening Night |

Notes:

- `alt` (a short description of the photo) is required; `caption` is optional and
  shows under the photo.
- Two or more photos give the gallery arrows and a row of thumbnails automatically.
- The gallery shows the whole photo without cropping it, so any shape works.
- Every work must keep at least one photo — `src/test/gallery.test.ts` checks that.

### Clips in a gallery

A gallery item can play a video instead of showing a still. Drop an **MP4** into
`public/gallery/` (the same folder used for drop-in photos), then give that work's
entry a `video` line. The `image` line is still required — it is the poster frame
shown before playback and the thumbnail in the row below:

```ts
"night-market-pop-up": [
  {
    image: "/gallery/market-night-1.jpg",     // poster frame + thumbnail
    video: "/gallery/market-night-clip.mp4",  // the clip
    alt: "Short description of the clip",
    caption: "Optional line shown underneath",
  },
],
```

Notes:

- The clip gets a play button; nothing starts playing on its own.
- Keep clips short (under ~30 seconds) so the page stays quick to open.
- `public/gallery/placeholder-clip.mp4` is a sample clip sitting in the Night
  Market Pop-up gallery — delete that entry and the file once you have real footage.

## Changing the logo

The logo is two plain image files in the `public/brand/` folder. No code needed —
just overwrite them with your own files, keeping the **same names**:

| File | Where it shows |
| --- | --- |
| `public/brand/ayari-logo-black.png` | The dark logo, on light pages |
| `public/brand/ayari-logo-white.png` | The light logo, on dark pages |

How to do it:

1. Export your new logo as a **PNG with a transparent background**.
2. Name the dark version `ayari-logo-black.png` and the light version
   `ayari-logo-white.png`.
3. Drop both into `public/brand/` and say "replace" when asked.
4. Save / reload. The header picks them up straight away.

Tips:

- Keep the two files the **same shape** as the current ones (420 wide by 265 tall)
  so nothing shifts. Any size is fine as long as the proportions match — a bigger
  file just looks sharper.
- The header shows the logo about 40px tall, so it needs to stay readable at that
  size. A wide wordmark works better than a tall one.
- The white version has to be visible on the near-black pages, so make sure it is
  actually white (or light) with a transparent background.

### The tab icon (favicon)

That is a separate file: `public/favicon.png`. It is the little square that shows
on the browser tab and in bookmarks.

1. Make a **square** PNG — 512x512 is a good size.
2. Name it `favicon.png`.
3. Drop it into the `public/` folder, replacing the one there.
4. Save. If the old one still shows, close and reopen the tab (browsers hold on
   to the old icon for a while).

Keep it simple — a symbol or a single letter reads best at that tiny size.

## Built with

- TanStack Start
- TypeScript
- React
- Tailwind CSS
