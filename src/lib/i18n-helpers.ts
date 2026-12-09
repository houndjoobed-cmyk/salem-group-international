export function localized<T extends Record<string, unknown>>(
  row: T,
  fieldBase: string,
  locale: string
): string {
  const frKey = `${fieldBase}Fr`;
  const enKey = `${fieldBase}En`;
  const frVal = typeof row[frKey] === "string" ? (row[frKey] as string) : "";
  const enVal = typeof row[enKey] === "string" ? (row[enKey] as string) : "";

  if (locale === "en" && enVal.trim().length > 0) {
    return enVal;
  }
  return frVal;
}

export function formatFcfa(amount: number, locale = "fr"): string {
  return new Intl.NumberFormat(locale === "en" ? "en-US" : "fr-FR").format(
    amount
  );
}
