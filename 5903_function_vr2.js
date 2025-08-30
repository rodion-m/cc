function vr2(A) {
  if (A.includes("`")) {
    return Be.default.quote([A, "<", "/dev/null"]);
  }
  let B = Be.default.parse(A);
  let Q = lq6(B);
  if (Q <= 0) {
    return Be.default.quote([A, "<", "/dev/null"]);
  }
  let Z = [...xr2(B, 0, Q), "< /dev/null", ...xr2(B, Q, B.length)];
  return Be.default.quote([Z.join(" ")]);
}