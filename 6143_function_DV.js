function DV(A) {
  let B = XH0(A);
  for (let Z = 0; Z < B.length; Z++) {
    let G = B[Z];
    if (G === undefined) {
      continue;
    }
    if (G === ">&" || G === ">") {
      let Y = B[Z - 1]?.trim();
      let I = B[Z + 1]?.trim();
      let W = B[Z + 2]?.trim();
      if (Y === undefined || I === undefined) {
        continue;
      }
      let J = G === ">&" && Ge.has(I);
      let X = G === ">" && I === "/dev/null";
      let F = G === ">" && I.startsWith("&") && I.length > 1 && Ge.has(I.slice(1));
      let V = G === ">" && I === "&" && W !== undefined && Ge.has(W);
      if (J || X || F || V) {
        if (Ge.has(Y.charAt(Y.length - 1))) {
          B[Z - 1] = Y.slice(0, -1).trim();
        }
        B[Z] = undefined;
        B[Z + 1] = undefined;
        if (V) {
          B[Z + 2] = undefined;
        }
      }
    }
  }
  let Q = B.filter(Z => Z !== undefined);
  return FH0(Q);
}