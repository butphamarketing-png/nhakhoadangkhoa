import { createContext, useContext, useMemo, type ReactNode } from "react";
import { BRAND } from "./constants";
import { BRAND_HOURS_SUMMARY } from "./brand-hours";
import { useCmsData } from "./cms-provider";

export type BrandInfo = typeof BRAND;

const BrandContext = createContext<BrandInfo>(BRAND);

function hasOldBrand(value: unknown) {
  return typeof value === "string" && /đăng\s*khoa|dang\s*khoa|dangkhoa/i.test(value);
}

function sanitizeSiteOverride(siteOverride: Partial<BrandInfo>): Partial<BrandInfo> {
  const next = { ...siteOverride };
  if (hasOldBrand(next.name)) next.name = BRAND.name;
  if (hasOldBrand(next.shortName)) next.shortName = BRAND.shortName;
  if (hasOldBrand(next.website)) next.website = BRAND.website;
  return next;
}

export function BrandProvider({ children }: { children: ReactNode }) {
  const siteOverride = useCmsData("site", {} as Partial<BrandInfo>);
  const brand = useMemo(
    () => ({ ...BRAND, ...sanitizeSiteOverride(siteOverride), hours: BRAND_HOURS_SUMMARY }),
    [siteOverride],
  );

  return <BrandContext.Provider value={brand}>{children}</BrandContext.Provider>;
}

export function useBrand() {
  return useContext(BrandContext);
}
