function gS6(A) {
  let B = A.match(/^\s*sed\s+/);
  if (!B) {
    return false;
  }
  let Q = A.slice(B[0].length);
  try {
    let Z = Kz0.parse(Q);
    let G = 0;
    let Y = false;
    for (let I = 0; I < Z.length; I++) {
      let W = Z[I];
      if (typeof W !== "string" && typeof W !== "object") {
        continue;
      }
      if (typeof W === "object" && W !== null && "op" in W && W.op === "glob") {
        return true;
      }
      if (typeof W !== "string") {
        continue;
      }
      if (W === "-e" && I + 1 < Z.length) {
        Y = true;
        I++;
        continue;
      }
      if (W.startsWith("-")) {
        continue;
      }
      G++;
      if (Y) {
        return true;
      }
      if (G > 1) {
        return true;
      }
    }
    return false;
  } catch (Z) {
    return true;
  }
}