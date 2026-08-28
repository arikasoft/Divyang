import crypto from "crypto";

export type PortalSource =
  | "AJMS2026"
  | "AJFT2026";

export function getSourceFromWebsite(
  website: string
): PortalSource | null {
  const value =
    website
      .toLowerCase()
      .replace(/^https?:\/\//, "")
      .replace(/^www\./, "")
      .split("/")[0];

  if (
    value === "ajmsbihar.org"
  ) {
    return "AJMS2026";
  }

  if (
    value === "ajftrust.org"
  ) {
    return "AJFT2026";
  }

  return null;
}

export function createVisitorId(
  sourceCode: PortalSource
) {
  const random =
    crypto
      .randomBytes(6)
      .toString("hex")
      .toUpperCase();

  return `${sourceCode}DIVA${random}`;
}