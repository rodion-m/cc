function ON6(A) {
  let B = new Date().toISOString().replace(/[:.]/g, "-");
  let Q = qN6("sha256").update(A).digest("hex").slice(0, 8);
  return `${B}-${Q}.txt`;
}