function zL6(A) {
  let B = JH0.parse(A.replaceAll("\"", `"${WH0}`).replaceAll("'", `'${IH0}`), Q => `$${Q}`);
  for (let Q = 0; Q < B.length; Q++) {
    let Z = B[Q];
    let G = B[Q + 1];
    if (Z === undefined) {
      continue;
    }
    if (typeof Z === "string") {
      continue;
    }
    if ("comment" in Z) {
      return false;
    }
    if ("op" in Z) {
      if (Z.op === "glob") {
        continue;
      } else if (jo2.has(Z.op)) {
        continue;
      } else if (Z.op === ">&") {
        if (G !== undefined && typeof G === "string" && Ge.has(G.trim())) {
          continue;
        }
      } else if (Z.op === ">") {
        if (G !== undefined && typeof G === "string" && G.trim() === "/dev/null") {
          continue;
        }
        if (G !== undefined && typeof G === "string" && G.trim().startsWith("&") && G.trim().length > 1 && Ge.has(G.trim().slice(1))) {
          continue;
        }
      }
      return false;
    }
  }
  return true;
}