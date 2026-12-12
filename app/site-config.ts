const siteAtRoot = process.env.SITE_AT_ROOT === "1";
export const siteUrl = siteAtRoot ? process.env.SITE_URL?.trim() : undefined;
export const formUrl = siteAtRoot ? siteUrl : process.env.NEXT_PUBLIC_FORMSUBMIT_FORM_URL?.trim();
