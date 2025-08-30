function RK() {
  return typeof Bun !== "undefined" && !!Bun?.embeddedFiles && Array.isArray(Bun?.embeddedFiles) && (Bun?.embeddedFiles?.length ?? 0) > 0;
}