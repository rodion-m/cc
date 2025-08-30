async (A, B, Q = []) => {
  try {
    let Z = ["--files", "--hidden"];
    Q.forEach(J => {
      Z.push("--glob", `!${J}`);
    });
    let Y = (await Ly(Z, A, B)).length;
    if (Y === 0) {
      return 0;
    }
    let I = Math.floor(Math.log10(Y));
    let W = Math.pow(10, I);
    return Math.round(Y / W) * W;
  } catch (Z) {
    w1(Z instanceof Error ? Z : new Error(String(Z)));
  }
}