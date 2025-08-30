function ET0(A) {
  if (A instanceof uF) {
    return A.message || aU;
  }
  if (!(A instanceof Error)) {
    return String(A);
  }
  let Q = yM5(A).filter(Boolean).join(`
`).trim() || "Error";
  if (Q.length <= 10000) {
    return Q;
  }
  let Z = 5000;
  let G = Q.slice(0, Z);
  let Y = Q.slice(-Z);
  return `${G}

... [${Q.length - 10000} characters truncated] ...

${Y}`;
}