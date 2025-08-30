function Fx6(A) {
  let B;
  try {
    B = new URL(A);
  } catch (Q) {
    throw new Error(`Invalid URL format: ${A}`);
  }
  if (B.protocol !== "http:" && B.protocol !== "https:") {
    throw new Error(`Invalid URL protocol: must use http:// or https://, got ${B.protocol}`);
  }
}