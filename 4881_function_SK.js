function SK(A) {
  let {
    relativePath: B
  } = So1(A);
  if (B && !B.startsWith("..")) {
    return B;
  }
  let Q = _VA();
  if (A.startsWith(Q + fI9)) {
    return "~" + A.slice(Q.length);
  }
  return A;
}