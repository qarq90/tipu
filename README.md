# tipu

Personal portfolio of Abdurrahman Qureshi, styled as a classified agency dossier.

Live site: https://abdurrahmanqureshi.vercel.app/

## Pages

| Route       | What it shows                  |
| ----------- | ------------------------------ |
| `/`         | Cover page                     |
| `/intel`    | About me: profile and dossier  |
| `/archives` | Projects                       |
| `/network`  | Contact links                  |

## Built with

Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4 and react-icons.

## Run locally

```bash
npm install
npm run dev      # http://localhost:3000
```

Other scripts: `npm run build`, `npm start` and `npm run lint`.

## Where things live

- `src/data/`: the content for the intel, archives and network pages
- `src/components/`: UI, grouped by page
- `src/app/`: routes, metadata and global styles
- `public/imgs/`: cover and project images
