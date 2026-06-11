import { SiteType } from "@/types/enums/siteType";
import { parseSiteType } from "@/utils/parseSiteType";
import { DEFAULT_LOCALE } from "@/constants/appConstants";
import { devLogger } from "@/utils/devLogger";

export const config = {
  defaultLocale: DEFAULT_LOCALE,
  siteType: parseSiteType(process.env.SITE_TYPE || "MAIN"),
};
