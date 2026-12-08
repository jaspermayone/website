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
