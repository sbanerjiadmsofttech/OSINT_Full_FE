import { cookies } from "next/headers";

export const setBrowserCookie = (setCookie: string) => {
  const cookiePairs =
    setCookie?.match(/(?:^|,\s*)([^=]+=[^;]+(?:;[^,]*)*)/g) || [];
  const trueCookieStrings =
    setCookie
      ?.split(/,(?=\s*\w+=)/)
      .map((c) => c.trim())
      .filter(Boolean) || [];

  for (const cookieStr of trueCookieStrings) {
    // Ignore cookies with names that look like dates (e.g. "29 Sep 2081 ...") by checking for space in the name
    const [cookiePair, ...attrParts] = cookieStr.split(";");
    const [name, ...valueParts] = cookiePair.trim().split("=");
    const value = valueParts.join("=");

    // Filter out pseudo-cookie name that are dates (contains space or ":")
    if (
      name &&
      value !== undefined &&
      !/\d{1,2} [A-Za-z]{3} \d{4}/.test(name) && // pattern like '29 Sep 2081'
      !/^\d{1,2}:\d{2}:\d{2}/.test(name)
    ) {
      // Always delete the existing cookie before setting the new one to ensure replacement
      cookies().delete(name.trim());
      cookies().set(name.trim(), value.trim(), {
        path: "/",
      });
    }
  }
};
