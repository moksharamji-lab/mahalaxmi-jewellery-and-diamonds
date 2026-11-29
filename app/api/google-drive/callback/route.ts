import { NextResponse } from "next/server";
import { google } from "googleapis";

import { getAuthenticatedAdminClient } from "@/lib/admin-pocketbase";

export const runtime = "nodejs";

const GOOGLE_OAUTH_STATE_COOKIE =
  "mahalaxmi_google_oauth_state";

const SECURE_HTML_HEADERS = {
  "Content-Type":
    "text/html; charset=utf-8",
  "X-Content-Type-Options":
    "nosniff",
  "X-Frame-Options":
    "DENY",
  "Referrer-Policy":
    "no-referrer",
  "X-Robots-Tag":
    "noindex, nofollow, noarchive",
  "Content-Security-Policy":
    "default-src 'none'; style-src 'unsafe-inline'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'",
  "Cross-Origin-Opener-Policy":
    "same-origin",
  "Cache-Control":
    "private, no-store, no-cache, max-age=0, must-revalidate, proxy-revalidate",
  "Surrogate-Control":
    "no-store",
  Pragma: "no-cache",
  Expires: "0",
};

function escapeHtml(value: string) {
  return value.replace(
    /[&<>"']/g,
    (character) => {
      switch (character) {
        case "&":
          return "&amp;";
        case "<":
          return "&lt;";
        case ">":
          return "&gt;";
        case '"':
          return "&quot;";
        case "'":
          return "&#39;";
        default:
          return character;
      }
    }
  );
}

function htmlResponse(
  title: string,
  heading: string,
  message: string,
  status: number
) {
  return new NextResponse(
    `<!DOCTYPE html>
<html>
  <head>
    <meta charset="utf-8" />
    <meta
      name="robots"
      content="noindex,nofollow,noarchive"
    />
    <meta
      name="referrer"
      content="no-referrer"
    />
    <title>${title}</title>
  </head>

  <body
    style="
      font-family: Arial, sans-serif;
      background: #111;
      color: white;
      padding: 40px;
    "
  >
    <div
      style="
        max-width: 800px;
        margin: 0 auto;
        padding: 30px;
        border: 1px solid #333;
        border-radius: 12px;
        background: #181818;
      "
    >
      <h1>${heading}</h1>
      <p>${message}</p>
    </div>
  </body>
</html>`,
    {
      status,
      headers: SECURE_HTML_HEADERS,
    }
  );
}

function refreshTokenResponse(
  refreshToken: string
) {
  const safeRefreshToken =
    escapeHtml(refreshToken);

  return new NextResponse(
    `<!DOCTYPE html>
<html>
  <head>
    <meta charset="utf-8" />
    <meta
      name="robots"
      content="noindex,nofollow,noarchive"
    />
    <meta
      name="referrer"
      content="no-referrer"
    />
    <title>Google Drive Authorization</title>
  </head>

  <body
    style="
      font-family: Arial, sans-serif;
      background: #111;
      color: white;
      padding: 40px;
    "
  >
    <div
      style="
        max-width: 800px;
        margin: 0 auto;
        padding: 30px;
        border: 1px solid #333;
        border-radius: 12px;
        background: #181818;
      "
    >
      <h1>Google Drive Authorization Successful</h1>
      <p>
        Copy the refresh token below into the Vercel environment variable
        <code>GOOGLE_DRIVE_REFRESH_TOKEN</code>. This token is shown only
        in this response and will not be displayed again.
      </p>
      <label
        for="google-drive-refresh-token"
        style="display: block; margin-top: 24px; font-weight: 700;"
      >
        Google Drive refresh token
      </label>
      <textarea
        id="google-drive-refresh-token"
        readonly
        spellcheck="false"
        autocapitalize="off"
        autocomplete="off"
        wrap="off"
        aria-label="Google Drive refresh token"
        style="
          box-sizing: border-box;
          width: 100%;
          min-height: 112px;
          margin-top: 8px;
          padding: 12px;
          border: 1px solid #666;
          border-radius: 8px;
          background: #0c0c0c;
          color: #fff;
          font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
          font-size: 14px;
          line-height: 1.5;
        "
      >${safeRefreshToken}</textarea>
      <p style="margin-top: 20px; color: #d6d6d6;">
        After saving it in Vercel, close this page. Do not share this token.
      </p>
    </div>
  </body>
</html>`,
    {
      status: 200,
      headers: SECURE_HTML_HEADERS,
    }
  );
}

export async function GET(
  request: Request
) {
  try {
    /*
     * The callback must belong to an authenticated
     * admin session.
     */
    const admin =
      await getAuthenticatedAdminClient();

    if (!admin) {
      return htmlResponse(
        "Google Drive Authorization",
        "Unauthorized",
        "You must be logged in as an administrator to complete Google Drive authorization.",
        401
      );
    }

    const url = new URL(request.url);

    const code =
      url.searchParams.get("code");

    const oauthError =
      url.searchParams.get("error");

    const returnedState =
      url.searchParams.get("state");

    /*
     * Read the state cookie from the incoming request.
     */
    const cookieHeader =
      request.headers.get("cookie") ?? "";

    const stateCookieMatch =
      cookieHeader.match(
        /(?:^|;\s*)mahalaxmi_google_oauth_state=([^;]+)/
      );

    const storedState =
      stateCookieMatch
        ? decodeURIComponent(
            stateCookieMatch[1]
          )
        : "";

    /*
     * Always reject a missing or mismatched state.
     */
    if (
      !returnedState ||
      !storedState ||
      returnedState !== storedState
    ) {
      return htmlResponse(
        "Google Drive Authorization",
        "Authorization validation failed",
        "The Google Drive authorization request could not be verified. Please start the authorization process again.",
        400
      );
    }

    if (oauthError) {
      console.error(
        "Google Drive OAuth provider returned an error."
      );

      return htmlResponse(
        "Google Drive Authorization",
        "Google Drive authorization failed",
        "Google Drive authorization was not completed. Please try again.",
        400
      );
    }

    if (!code) {
      return htmlResponse(
        "Google Drive Authorization",
        "Authorization code missing",
        "No authorization code was provided by Google. Please start the authorization process again.",
        400
      );
    }

    const clientId =
      process.env.GOOGLE_OAUTH_CLIENT_ID;

    const clientSecret =
      process.env.GOOGLE_OAUTH_CLIENT_SECRET;

    const redirectUri =
      process.env.GOOGLE_OAUTH_REDIRECT_URI;

    if (!clientId) {
      throw new Error(
        "GOOGLE_OAUTH_CLIENT_ID is missing"
      );
    }

    if (!clientSecret) {
      throw new Error(
        "GOOGLE_OAUTH_CLIENT_SECRET is missing"
      );
    }

    if (!redirectUri) {
      throw new Error(
        "GOOGLE_OAUTH_REDIRECT_URI is missing"
      );
    }

    const oauth2Client =
      new google.auth.OAuth2(
        clientId,
        clientSecret,
        redirectUri
      );

    /*
     * Exchange the authorization code on the server. Access tokens and
     * client credentials remain server-side; the refresh token is presented
     * once below to the authenticated administrator for manual deployment.
     */
    const { tokens } =
      await oauth2Client.getToken(code);

    if (!tokens.refresh_token) {
      return htmlResponse(
        "Google Drive Authorization",
        "Authorization completed",
        "Google did not return a refresh token. Please run the Google Drive authorization again.",
        400
      );
    }

    const response =
      refreshTokenResponse(
        tokens.refresh_token
      );

    /*
     * OAuth state is single-use. Remove it immediately
     * after a successful validation/exchange.
     */
    response.cookies.set({
      name:
        GOOGLE_OAUTH_STATE_COOKIE,
      value: "",
      httpOnly: true,
      secure:
        process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 0,
      expires: new Date(0),
    });

    return response;
  } catch {
    console.error(
      "Google Drive OAuth callback failed."
    );

    return htmlResponse(
      "Google Drive Authorization",
      "Google Drive authorization failed",
      "Google Drive authorization could not be completed. Please try again.",
      500
    );
  }
}
