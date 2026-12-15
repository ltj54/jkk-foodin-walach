const siteAtRoot = process.env.SITE_AT_ROOT === "1";
export const siteUrl = siteAtRoot ? process.env.SITE_URL?.trim() : undefined;
