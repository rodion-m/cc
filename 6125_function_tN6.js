function tN6(A, B = false) {
  let Q = "";
  let Z = "";
  let G = false;
  let Y = false;
  let I = false;
  for (let W = 0; W < A.length; W++) {
    let J = A[W];
    if (I) {
      I = false;
      if (!G) {
        Q += J;
      }
      if (!G && !Y) {
        Z += J;
      }
      continue;
    }
    if (J === "\\") {
      I = true;
      if (!G) {
        Q += J;
      }
      if (!G && !Y) {
        Z += J;
      }
      continue;
    }
    if (J === "'" && !Y) {
      G = !G;
      continue;
    }
    if (J === "\"" && !G) {
      Y = !Y;
      if (!B) {
        continue;
      }
    }
    if (!G) {
      Q += J;
    }
    if (!G && !Y) {
      Z += J;
    }
  }
  return {
    withDoubleQuotes: Q,
    fullyUnquoted: Z
  };
}