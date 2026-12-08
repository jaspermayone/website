import { createGithubDiscussionsAdapter } from "@fuma-comment/github-discussions";
import { getTokenFromRequest } from "./github-oauth";
import { siteUrl } from "./defs";

// Blog comments live in GitHub Discussions, so the site needs no database.
// Readers sign in with GitHub. Each post maps to one discussion.
const repo = process.env.COMMENTS_GITHUB_REPO ?? "";
const repoId = process.env.COMMENTS_GITHUB_REPO_ID ?? "";
const categoryId = process.env.COMMENTS_GITHUB_CATEGORY_ID ?? "";

// Comments stay off until the repo and category are configured.
export const commentsEnabled = Boolean(repo && repoId && categoryId);

export const commentsAdapter = createGithubDiscussionsAdapter({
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
