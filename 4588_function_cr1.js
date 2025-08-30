function cr1(A) {
  let B = {};
  for (let Q of A) {
    let Z = Q.indexOf(":");
    if (Z === -1) {
      throw new Error(`Invalid header format: "${Q}". Expected format: "Header-Name: value"`);
    }
    let G = Q.substring(0, Z).trim();
    let Y = Q.substring(Z + 1).trim();
    if (!G) {
      throw new Error(`Invalid header: "${Q}". Header name cannot be empty.`);
    }
    B[G] = Y;
  }
  return B;
}