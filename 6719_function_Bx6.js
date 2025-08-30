function Bx6(A) {
  let B = A;
  let Q = "";
  let Z = 0;
  let G = 10;
  while (B !== Q && Z < G) {
    Q = B;
    B = B.normalize("NFKC");
    B = B.replace(/[\p{Cf}\p{Co}\p{Cn}]/gu, "");
    B = B.replace(/[\u200B-\u200F]/g, "").replace(/[\u202A-\u202E]/g, "").replace(/[\u2066-\u2069]/g, "").replace(/[\uFEFF]/g, "").replace(/[\uE000-\uF8FF]/g, "");
    Z++;
  }
  if (Z >= G) {
    throw new Error(`Unicode sanitization reached maximum iterations (${G}) for input: ${A.slice(0, 100)}`);
  }
  return B;
}