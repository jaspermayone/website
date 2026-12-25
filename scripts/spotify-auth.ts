#!/usr/bin/env bun
/**
 * Sign in to Spotify and save the refresh token as a production variable of
 * the linked Vercel project. The token is never printed.
 *
 * Spotify refresh tokens stop after six months, so run this again then. The
 * new token is live after the next production deploy.
 *
 * The Spotify app needs the redirect URI http://127.0.0.1:8888/callback.
 *
 * Env: SPOTIFY_CLIENT_ID, SPOTIFY_CLIENT_SECRET (Bun reads .env.local).
 *
 * Usage:
 *   bun run spotify-auth
 */

import { spawn } from "node:child_process";
import { randomBytes } from "node:crypto";
import { createServer } from "node:http";

const redirectUri = "http://127.0.0.1:8888/callback";
const scope =
  "user-read-currently-playing user-read-recently-played user-top-read";

const id = process.env.SPOTIFY_CLIENT_ID;
const secret = process.env.SPOTIFY_CLIENT_SECRET;
if (!id || !secret) {
  console.error("Set SPOTIFY_CLIENT_ID and SPOTIFY_CLIENT_SECRET first.");
  process.exit(1);
}

const state = randomBytes(16).toString("hex");
const { promise, resolve } = Promise.withResolvers<string | null>();

const server = createServer((request, response) => {
  const url = new URL(request.url ?? "/", redirectUri);
  if (url.pathname !== "/callback") {
    response.writeHead(404).end("Not found");
  } else if (url.searchParams.get("state") !== state) {
    response.writeHead(400).end("Wrong state");
  } else {
    response.end("Done. You can close this tab.");
    resolve(url.searchParams.get("code"));
  }
}).listen(8888, "127.0.0.1");

const query = new URLSearchParams({
  response_type: "code",
  client_id: id,
  scope,
  redirect_uri: redirectUri,
  state,
});
console.log(
  `Open this link to sign in:\n\nhttps://accounts.spotify.com/authorize?${query}\n`
);

const code = await promise;
server.close();
if (!code) {
  console.error("Spotify did not give access.");
  process.exit(1);
}

const response = await fetch("https://accounts.spotify.com/api/token", {
  method: "POST",
  headers: {
    Authorization: `Basic ${Buffer.from(`${id}:${secret}`).toString("base64")}`,
  },
  body: new URLSearchParams({
    grant_type: "authorization_code",
    code,
    redirect_uri: redirectUri,
  }),
});
const refreshToken = response.ok
  ? (await response.json()).refresh_token
  : undefined;
if (!refreshToken) {
  console.error(`Spotify gave no refresh token (status ${response.status}).`);
  process.exit(1);
}

const vercel = spawn(
  "vercel",
  [
    "env",
    "add",
    "SPOTIFY_REFRESH_TOKEN",
    "production",
    "--sensitive",
    "--force",
  ],
  { stdio: ["pipe", "inherit", "inherit"] }
);
vercel.stdin.end(refreshToken);
vercel.on("close", (code) => process.exit(code ?? 1));
