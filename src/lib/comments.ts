import { createGithubDiscussionsAdapter } from "@fuma-comment/github-discussions";
import { getTokenFromRequest } from "./github-oauth";
import { siteUrl } from "./defs";

// Blog comments live in GitHub Discussions, so the site needs no database.
// Readers sign in with GitHub. Each post maps to one discussion.
const repo = process.env.COMMENTS_GITHUB_REPO ?? "";
const repoId = process.env.COMMENTS_GITHUB_REPO_ID ?? "";
const categoryId = process.env.COMMENTS_GITHUB_CATEGORY_ID ?? "";

// Comments stay off until every value below is configured.
// Sign-in and signed-out reads need the other values too, so all are required.
export const commentsEnabled = Boolean(
  repo &&
  repoId &&
  categoryId &&
  process.env.COMMENTS_GITHUB_READ_TOKEN &&
  process.env.COMMENTS_GITHUB_CLIENT_ID &&
  process.env.COMMENTS_GITHUB_CLIENT_SECRET &&
  process.env.COMMENTS_TOKEN_SECRET
);

const adapter = createGithubDiscussionsAdapter({
  repo,
  repoId,
  categoryId,
  category: process.env.COMMENTS_GITHUB_CATEGORY,
  ownerLogins: ["jaspermayone"],
  readToken: process.env.COMMENTS_GITHUB_READ_TOKEN,
  pageToTitle: (page) => `blog/${page}`,
  pageToUrl: (page) => `${siteUrl}/blog/${page}`,
  getToken: getTokenFromRequest,
});

// A revoked or expired reader token makes the GitHub call throw, which would
// break the comments for that reader on every post. Treat it as signed out.
export const commentsAdapter: typeof adapter = {
  ...adapter,
  auth: {
    ...adapter.auth,
    async getSession(request) {
      try {
        return await adapter.auth.getSession(request);
      } catch (error) {
        // Only a rejected token means "signed out". Other failures, such as a
        // GitHub outage, are real errors.
        if (
          error instanceof Error &&
          /GitHub GraphQL 401/.test(error.message)
        ) {
          return null;
        }
        throw error;
      }
    },
  },
};
