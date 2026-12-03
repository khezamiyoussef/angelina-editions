// All external links live here. Edit URLs freely.
const TRACKING = /^(utm_.*|fbclid|ltsid|gclid|igshid)$/i;

export function cleanUrl(url: string): string {
  const u = new URL(url);
  [...u.searchParams.keys()].forEach((k) => TRACKING.test(k) && u.searchParams.delete(k));
  return u.toString();
}

export const editions = {
  name: "Angelina Editions",
  handle: "@angelina.editions",
  url: cleanUrl("https://www.instagram.com/angelina.editions/"),
  linkedin: cleanUrl("https://www.linkedin.com/company/ang%C3%A9lina-editions/"),
};

export const angelina = {
  name: "Angelina Loizeau",
  handle: "@aloizeau",
  url: cleanUrl("https://www.instagram.com/aloizeau/"),
  email: "angelinaloizeau@icloud.com",
};
