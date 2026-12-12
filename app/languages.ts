export const languages = {
  nb: { home: "/", privacy: "/personvern/", confirmation: "foresporsel-sendt/" },
  en: { home: "/en/", privacy: "/en/privacy/", confirmation: "en/request-sent/" },
} as const;

export type Language = keyof typeof languages;
