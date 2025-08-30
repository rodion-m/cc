A => {
  if (typeof globalThis.process !== "undefined") {
    return globalThis.process.env?.[A]?.trim() ?? undefined;
  }
  if (typeof globalThis.Deno !== "undefined") {
    return globalThis.Deno.env?.get?.(A)?.trim();
  }
  return;
}