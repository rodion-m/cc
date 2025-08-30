function u1B(A) {
  let B = DV(A);
  if (B.length === 0) {
    return "other";
  }
  for (let Q of B) {
    let Z = Q.split(" ")[0] || "";
    if (Yj6.includes(Z)) {
      return Z;
    }
  }
  return "other";
}