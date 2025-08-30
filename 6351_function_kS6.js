function kS6(A) {
  let B = M1B.parse(A, Z => `$${Z}`);
  let Q = [];
  for (let Z of B) {
    if (typeof Z === "string") {
      Q.push(Z);
    } else if (typeof Z === "object" && Z !== null && "op" in Z && Z.op === "glob" && "pattern" in Z) {
      Q.push(String(Z.pattern));
    }
  }
  return Q;
}