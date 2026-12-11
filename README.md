# Portfolio

Vite + React + TypeScript + Tailwind v4 + Motion.

## Run
```
npm install
npm run dev
```

## Edit content
Everything is in `src/data.ts`: profile, summary, projects, terminal replays.
Fill the `TODO`s (repo links, email, LinkedIn, real terminal output).

## Demo videos
Put an .mp4 in `public/demos/` and set `demo: '/demos/<file>.mp4'` on the project. It plays inside the terminal once the commands finish. Keep it small: `ffmpeg -i in.mp4 -an -c:v libx264 -crf 28 -preset veryfast -movflags +faststart out.mp4`

## Screenshots
Put images in `public/covers/` and set `cover: '/covers/<file>.webp'` on the project.
Put your resume at `public/resume.pdf`.

## Sections and components
| Section | Component |
|---|---|
| Summary highlights | `src/components/BlurHighlight.tsx` |
| Project orbit (home) | `src/components/SpinShutter.tsx` |
| In-depth review on scroll | `src/components/ScrollPortal.tsx` |
| Terminal in each project | `src/components/TerminalReplay.tsx` |
| Dev ID card | `src/components/DevCard.tsx` |

To compare with the React Bits Starter versions:
```
npx shadcn@latest add @reactbits-starter/album-rail-tw
npx shadcn@latest add @reactbits-starter/blur-highlight-tw
npx shadcn@latest add @reactbits-starter/scroll-portal-tw
npx shadcn@latest add @reactbits-starter/credit-card-tw
npx shadcn@latest add @reactbits-starter/terminal-replay-tw
```
They land in `src/components/`. Swap the imports in `src/App.tsx` / `ScrollPortal.tsx` if you like them more.

## Deploy
Push to GitHub, import the repo on vercel.com, framework preset: Vite.
