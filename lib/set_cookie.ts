import { cookies } from "next/headers";
import * as setCookieParser from "set-cookie-parser";

// export const setBrowserCookie = (setCookie: string) => {
//   const cookiePairs =
//     setCookie?.match(/(?:^|,\s*)([^=]+=[^;]+(?:;[^,]*)*)/g) || [];
//   const trueCookieStrings =
//     setCookie
//       ?.split(/,(?=\s*\w+=)/)
//       .map((c) => c.trim())
//       .filter(Boolean) || [];

//   for (const cookieStr of trueCookieStrings) {
//     // Ignore cookies with names that look like dates (e.g. "29 Sep 2081 ...") by checking for space in the name
//     const [cookiePair, ...attrParts] = cookieStr.split(";");
//     const [name, ...valueParts] = cookiePair.trim().split("=");
//     const value = valueParts.join("=");

//     // Filter out pseudo-cookie name that are dates (contains space or ":")
//     if (
//       name &&
//       value !== undefined &&
//       !/\d{1,2} [A-Za-z]{3} \d{4}/.test(name) && // pattern like '29 Sep 2081'
//       !/^\d{1,2}:\d{2}:\d{2}/.test(name)
//     ) {
//       // Always delete the existing cookie before setting the new one to ensure replacement
//       cookies().delete(name.trim());
//       cookies().set(name.trim(), value.trim(), {
//         path: "/",
//       });
//     }
//   }
// };

const parseCookie = (cookieStr: string) => {
  const parts = cookieStr.split(";").map((part) => part.trim());
  const [nameValue, ...attrParts] = parts;
  const [name, ...valueParts] = nameValue.split("=");
  const value = valueParts.join("=");
  const attrs: Record<string, any> = {};
  for (const attr of attrParts) {
    const [attrName, ...attrValue] = attr.split("=");
    attrs[attrName.toLowerCase()] = attrValue.join("=") || true;
  }
  return { name: name?.trim(), value: value?.trim(), attrs };
};

// For correct expiry, 'expires' must be a valid date, 'max-age' as number
const parseCookieOptions = (attrs: Record<string, any>) => {
  const options: any = {
    httpOnly:
      String(attrs.httponly).toLowerCase() === "true" ||
      attrs.httponly === true,
    path: attrs.path || "/",
    sameSite: attrs.samesite ? attrs.samesite : "lax",
  };
  if (attrs.secure) options.secure = true;
  if (attrs["max-age"] && !isNaN(Number(attrs["max-age"])))
    options.maxAge = Number(attrs["max-age"]);
  if (attrs.expires) {
    const expiresDate = new Date(attrs.expires);
    if (!isNaN(expiresDate.getTime())) options.expires = expiresDate;
  }
  return options;
};

export const setBrowserCookie = (setCookie: string) => {
  let accessTokenCookie: any = null;
  let refreshTokenCookie: any = null;
  if (setCookie) {
    // Support multiple cookies (comma-separated or multiple Set-Cookie headers concatenated)
    // Properly split Set-Cookie headers. Each Set-Cookie is separated by comma,
    // but values/payload may also contain comma, so safer to split at ';' after "expires" or just use regex to get all cookie definitions.
    // Let's split on occurrence of Set-Cookie-style name=value;
    // This regex assumes that each cookie string can have semicolon attributes, and expires contains a comma.
    const cookieStrings = [];
    // Split at commas ONLY if NOT inside Expires=... (which contains comma)
    let cookieParts = setCookie.split(/,(?=[^;]+=[^;]+;)/g);
    for (let part of cookieParts) {
      cookieStrings.push(part.trim());
    }

    for (const cookieStr of cookieStrings) {
      const { name, value, attrs } = parseCookie(cookieStr);
      if (name?.trim() === "accessToken") {
        accessTokenCookie = { value: value?.replace(/^j:/, ""), attrs };
      } else if (name?.trim() === "refreshToken") {
        refreshTokenCookie = { value, attrs };
      }
    }
  }

  if (accessTokenCookie) {
    cookies().set(
      "accessToken",
      accessTokenCookie.value,
      parseCookieOptions(accessTokenCookie.attrs)
    );
  }
  if (refreshTokenCookie) {
    cookies().set(
      "refreshToken",
      refreshTokenCookie.value,
      parseCookieOptions(refreshTokenCookie.attrs)
    );
  }
};

export const parseBackendExpiryFromSetCookie = (setCookieHeader: string) => {
  // Parse all cookies in the header
  // setCookieParser.parse doesn't always properly parse multiple cookies in a single header string,
  // especially when separated by commas and with attributes containing commas (like Expires).
  // We'll manually parse the string for robustness.
  const cookiePairs: Record<string, any> = {};
  // This regex matches cookies even if Expires attribute contains a comma
  const pattern = /([^=]+)=([^;]+);([^,]*,?([^=]+=[^;]+;[^,]*)*)/g;
  let match: RegExpExecArray | null;
  // Fallback: also split carefully in case there are attributes after cookie pairs (edge cases)
  let rawCookies = setCookieHeader.split(/,(?=\s*\w+=)/g);
  for (let rawCookie of rawCookies) {
    const [cookiePart, ...attrParts] = rawCookie.split(";");
    const [name, ...valueParts] = cookiePart.trim().split("=");
    const value = valueParts.join("=");
    const attrs: Record<string, string> = {};

    for (let attr of attrParts) {
      let [k, ...v] = attr.trim().split("=");
      if (k && v.length) {
        attrs[k.toLowerCase()] = v.join("=");
      } else if (k) {
        attrs[k.toLowerCase()] = true as any;
      }
    }
    // Normalize attributes for compatibility with code below
    if (attrs["expires"]) attrs["expires"] = attrs["expires"];
    if (attrs["max-age"]) attrs["maxAge"] = attrs["max-age"];
    cookiePairs[name.trim()] = {
      value: value.trim(),
      ...attrs,
    };
  }

  // Adjust these names to your backend cookie names
  const access = cookiePairs["accessToken"];

  // Prefer Expires/Max-Age from the cookie attributes
  if (access) {
    if (access.expires) {
      return Math.floor(new Date(access.expires).getTime() / 1000);
    }
    if (typeof access.maxAge !== "undefined") {
      return Math.floor(Date.now() / 1000) + Number(access.maxAge);
    }
    // Fallback: if cookie value is a JWT, decode `exp`
    if (access.value && access.value.includes(".")) {
      try {
        const payloadJson = Buffer.from(
          access.value.split(".")[1],
          "base64"
        ).toString("utf8");
        const payload = JSON.parse(payloadJson);
        if (typeof payload.exp === "number") return payload.exp;
      } catch {}
    }
  }
  return undefined;
};
