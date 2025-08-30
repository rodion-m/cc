function Af6(A, B) {
  if (!B || B === "*") {
    return true;
  }
  if (/^[a-zA-Z0-9_|]+$/.test(B)) {
    if (B.includes("|")) {
      return B.split("|").map(Z => Z.trim()).includes(A);
    }
    return A === B;
  }
  try {
    return new RegExp(B).test(A);
  } catch {
    x1(`Invalid regex pattern in hook matcher: ${B}`);
    return false;
  }
}