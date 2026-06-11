import { SiteType } from "@/types/enums/siteType";

export function parseSiteType(type: string): SiteType {
  if (type === "REGIONAL") return SiteType.REGIONAL;
  return SiteType.MAIN;
}
