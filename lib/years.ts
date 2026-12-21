// Pages are pre-rendered, so these are recalculated whenever a page is regenerated
// (see `revalidate` in app/layout.tsx), not only on each deploy.

/** Year for the copyright line. */
export const currentYear = () => new Date().getFullYear();

/** Forward-looking year for "take off in ..." copy: from October on, talk about next year. */
export const targetYear = () => {
  const now = new Date();
  return now.getMonth() >= 9 ? now.getFullYear() + 1 : now.getFullYear();
};
