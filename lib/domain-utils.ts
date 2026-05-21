export const DOMAIN_REGEX =
  /^(?!:\/\/)(?=.{1,253}$)(([a-zA-Z0-9-]{1,63}\.)+([a-zA-Z]{2,}))$/;

export const sanitizeDomainInput = (value: string) =>
  value
    .trim()
    .toLowerCase()
    .replace(/^https?:\/\//, "")
    .replace(/^www\./, "")
    .replace(/\/.*$/, "");

export const isValidDomain = (value: string) => DOMAIN_REGEX.test(value);

export const formatDomain = (domain: string) => {
  try {
    if (/^[a-zA-Z0-9.-]+$/.test(domain)) {
      return domain.replace(/^www\./, "");
    }

    let urlString = domain.trim();

    if (!/^([a-z][a-z0-9+\-.]*:)?\/\//i.test(urlString)) {
      urlString = "http://" + urlString;
    }

    let urlObj;
    try {
      urlObj = new URL(urlString);
    } catch {
      const match = urlString.match(/([a-zA-Z0-9\-\.]+\.[a-zA-Z]{2,})/);
      if (match) {
        return match[1].replace(/^www\./, "");
      }
      return domain;
    }

    return urlObj.hostname.replace(/^www\./, "");
  } catch {
    return domain;
  }
};

export const validateSearchQuery = (
  query: string,
  inputType: string
): { valid: boolean; message: string } => {
  let valid = true;
  let message = "Invalid search query";

  if (inputType === "domain") {
    const value = formatDomain(query.trim());
    if (!DOMAIN_REGEX.test(value)) {
      valid = false;
      message = "Please enter a valid domain in format example.com";
    }
  } else if (inputType === "username") {
    if (query.trim().length > 0 && query.includes("@")) {
      valid = false;
      message = "Invalid username format";
    }
  } else if (inputType === "email") {
    if (query.trim().length > 0 && query.includes("@")) {
      valid = false;
      message = "Invalid email format";
    }
  }

  return { valid, message };
};
