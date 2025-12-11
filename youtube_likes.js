import express from "express";
import open from "open";
import fs from "fs";
import { google } from "googleapis";

const CRED = JSON.parse(fs.readFileSync("credentials.json"));
const { client_id, client_secret, redirect_uris } = CRED.installed ?? CRED.web;
const oAuth2Client = new google.auth.OAuth2(client_id, client_secret, redirect_uris[0]);

const SCOPES = ["https://www.googleapis.com/auth/youtube.readonly"];
const TOKEN_PATH = "token.json";

const app = express();

app.get("/oauth2callback", async (req, res) => {
  const code = req.query.code;
  const { tokens } = await oAuth2Client.getToken(code);
  oAuth2Client.setCredentials(tokens);
  fs.writeFileSync(TOKEN_PATH, JSON.stringify(tokens));
  res.send("Authenticated! You can close this tab.");
  console.log("Saved token to", TOKEN_PATH);
  await fetchLikes(oAuth2Client);
  process.exit(0);
});

async function fetchLikes(auth) {
  const youtube = google.youtube({ version: "v3", auth });
  let nextPageToken = null;
  do {
    const resp = await youtube.playlistItems.list({
      part: ["snippet","contentDetails"],
      playlistId: "LL",
      maxResults: 50,
      pageToken: nextPageToken || undefined,
    });
    (resp.data.items || []).forEach(item => {
      console.log(item.snippet.title, item.contentDetails.videoId);
    });
    nextPageToken = resp.data.nextPageToken;
  } while (nextPageToken);
}

app.listen(3000, async () => {
  // If token exists, use it directly
  if (fs.existsSync(TOKEN_PATH)) {
    const tokens = JSON.parse(fs.readFileSync(TOKEN_PATH));
    oAuth2Client.setCredentials(tokens);
    await fetchLikes(oAuth2Client);
    process.exit(0);
  }
  // otherwise start auth
  const authUrl = oAuth2Client.generateAuthUrl({
    access_type: "offline",
    scope: SCOPES,
    prompt: "consent",
  });
  console.log("Opening browser to:", authUrl);
  await open(authUrl);
});
