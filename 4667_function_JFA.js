function JFA(A, B) {
  if (!B.applyRegexFlags || !A.flags) {
    return A.source;
  }
  let Q = {
    i: A.flags.includes("i"),
    m: A.flags.includes("m"),
    s: A.flags.includes("s")
  };
  let Z = Q.i ? A.source.toLowerCase() : A.source;
  let G = "";
  let Y = false;
  let I = false;
  let W = false;
  for (let J = 0; J < Z.length; J++) {
    if (Y) {
      G += Z[J];
      Y = false;
      continue;
    }
    if (Q.i) {
      if (I) {
        if (Z[J].match(/[a-z]/)) {
          if (W) {
            G += Z[J];
            G += `${Z[J - 2]}-${Z[J]}`.toUpperCase();
            W = false;
          } else if (Z[J + 1] === "-" && Z[J + 2]?.match(/[a-z]/)) {
            G += Z[J];
            W = true;
          } else {
            G += `${Z[J]}${Z[J].toUpperCase()}`;
          }
          continue;
        }
      } else if (Z[J].match(/[a-z]/)) {
        G += `[${Z[J]}${Z[J].toUpperCase()}]`;
        continue;
      }
    }
    if (Q.m) {
      if (Z[J] === "^") {
        G += `(^|(?<=[\r
]))`;
        continue;
      } else if (Z[J] === "$") {
        G += `($|(?=[\r
]))`;
        continue;
      }
    }
    if (Q.s && Z[J] === ".") {
      G += I ? `${Z[J]}\r
` : `[${Z[J]}\r
]`;
      continue;
    }
    G += Z[J];
    if (Z[J] === "\\") {
      Y = true;
    } else if (I && Z[J] === "]") {
      I = false;
    } else if (!I && Z[J] === "[") {
      I = true;
    }
  }
  try {
    new RegExp(G);
  } catch {
    console.warn(`Could not convert regex pattern at ${B.currentPath.join("/")} to a flag-independent form! Falling back to the flag-ignorant source`);
    return A.source;
  }
  return G;
}