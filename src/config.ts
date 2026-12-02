// Feature switches. Flip to true when the content is approved and ready to go live.
export const FEATURES = {
  /** Services (private parties, catering, workshops…): pages, menu items, home section and all links to them */
  services: true,
  /** While services is false: Serbian ids of single services that are already live (page, menu link, footer) */
  liveServices: ['korporativni-dogadjaji'] as string[],
  /** Events: archive, event pages, home section, menu link */
  events: true,
  /** Chef's Table: page, home section, menu link */
  chefsTable: true,
};
