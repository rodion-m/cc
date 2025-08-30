async function VO0(A) {
  if (A && /^v?\d+\.\d+\.\d+(-\S+)?$/.test(A)) {
    if (A.startsWith("v")) {
      return A.slice(1);
    } else {
      return A;
    }
  }
  let B = A || "stable";
  if (B !== "stable" && B !== "latest") {
    throw new Error(`Invalid channel: ${A}. Use 'stable' or 'latest'`);
  }
  return NU5(B, UvB);
}