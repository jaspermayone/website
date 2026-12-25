This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Blog comments

Blog posts use [fuma-comment](https://github.com/fuma-nama/fuma-comment) with the GitHub Discussions adapter. The comments are stored in GitHub Discussions, so the site needs no database. Readers sign in with GitHub.

```mermaid
flowchart LR
  Reader -->|sign in| OAuth["/api/comments/oauth/*"]
  OAuth -->|token in encrypted cookie| Reader
  Reader -->|read and post| API["/api/comments/*"]
  API -->|GraphQL| Discussions["GitHub Discussions"]
```

The comment section shows only when all the variables below are set at build time. `COMMENTS_GITHUB_CATEGORY` is optional. The API routes read them at run time too, so set them for both. Only published posts in `defs.ts` get a thread.

| Variable                        | Value                                                                                                                                         |
| ------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| `COMMENTS_GITHUB_REPO`          | `owner/name` of the public repo that holds the discussions                                                                                    |
| `COMMENTS_GITHUB_REPO_ID`       | The repo node ID (`R_...`)                                                                                                                    |
| `COMMENTS_GITHUB_CATEGORY_ID`   | The discussion category node ID (`DIC_...`)                                                                                                   |
| `COMMENTS_GITHUB_CATEGORY`      | The category name, for example `Comments`                                                                                                     |
| `COMMENTS_GITHUB_READ_TOKEN`    | A fine-grained PAT for this repo only, with Discussions read and write. It reads for signed-out readers and opens a discussion for each post. |
| `COMMENTS_GITHUB_CLIENT_ID`     | The GitHub OAuth App client ID                                                                                                                |
| `COMMENTS_GITHUB_CLIENT_SECRET` | The GitHub OAuth App client secret                                                                                                            |
| `COMMENTS_TOKEN_SECRET`         | 32 or more random characters, to encrypt the reader's token cookie                                                                            |

Get the node IDs with:

```bash
gh api graphql -f query='{ repository(owner:"OWNER", name:"REPO"){ id discussionCategories(first:25){ nodes { id name } } } }'
```

Set the OAuth App callback URL to `https://jaspermayone.com/api/comments/oauth/callback`.

## Live location and music

The home page shows where I am and how far that is from the visitor. The footer shows what plays on Spotify. Each part hides itself when its data or its variables are missing.

```mermaid
flowchart LR
  Phone[iPhone Shortcut] -->|"POST /api/location"| Site
  Site -->|city and rounded coordinates| Blob[(Private Vercel Blob)]
  Site -->|city, when it changes| GitHub[GitHub profile]
  Visitor -->|"GET /api/location"| Site
  Spotify -->|"GET /api/now-playing"| Site
  Mapbox -->|"GET /api/location/map"| Site
  Site -->|map| Profile[Profile README]
```

Privacy rules, in `src/lib/location.ts`:

- The store holds one record, with no history. Coordinates are rounded to one decimal (about 11 km).
- In a home area (`homeAreas` in `defs.ts`), the store holds only the name and the middle of that area, never the town.
- Coordinates decide what is home, so a missing or translated state name cannot show the town.
- The map (`src/lib/location-map.ts`) uses only the stored location. In Vermont it shows the whole state. Elsewhere it shows an area about 90 km wide. The profile README holds one fixed image address and no place name, because its Git history is public.
- The low battery line shows only at 20% or less, for three hours after the phone sent it.
- The line disappears when the phone has sent nothing for four days. The GitHub profile keeps the last city until the phone sends again.

### Variables (Production only)

| Variable                | Value                                                                                                                               |
| ----------------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| `LOCATION_SECRET`       | A long random string. The phone sends it as a bearer token.                                                                         |
| `GITHUB_TOKEN`          | Optional. A fine-grained PAT with only the account permission Profile: read/write. The repo stats (`/api/github-stats`) use it too. |
| `MAPBOX_TOKEN`          | Optional. A public Mapbox token (`styles:tiles` scope) for the README map                                                           |
| `SPOTIFY_CLIENT_ID`     | The Spotify app client ID                                                                                                           |
| `SPOTIFY_CLIENT_SECRET` | The Spotify app client secret                                                                                                       |
| `SPOTIFY_REFRESH_TOKEN` | `bun run spotify-auth` sets it. It stops after six months, so run it again then.                                                    |

### Setup

1. Make the store: `vercel blob create-store live-status --access private --environment production`.
2. Set the variables with `vercel env add <name> production --sensitive`.
3. Make a Spotify app at <https://developer.spotify.com/dashboard> with the redirect URI `http://127.0.0.1:8888/callback`. The owner needs Spotify Premium. Put its ID and secret in `.env.local` too, then run `bun run spotify-auth`.
4. Deploy, so that the site reads the variables.
5. On the iPhone, make a shortcut with three actions:
   - **Get Current Location**.
   - **Get Battery Level**.
   - **Get Contents of URL**: `https://jaspermayone.com/api/location`, method POST, header `Authorization` with the value `Bearer <LOCATION_SECRET>`, and a JSON body with the text fields `lat`, `lng`, `city`, `state` and `country`. Fill each one from the matching detail of Current Location (`country` is called Region or Country/Region).
     Add one more text field, `battery`, with the battery level. It is optional.
6. In the Automation tab, run the shortcut at a few times of day with **Run Immediately**. Add a **Battery Level** automation for "falls below 20%" and one for 10%, so the low battery line shows at the right time.
