function dS6(A) {
  let B = A.split(";");
  for (let Q of B) {
    let Z = Q.trim();
    if (!Z) {
      continue;
    }
    if (/^(([0-9]+|\$|,|\/[^/]+\/)(,([0-9]+|\$|,|\/[^/]+\/))*\s*)?[wW]\s+\S+/.test(Z)) {
      return true;
    }
    if (/^(([0-9]+|\$|,|\/[^/]+\/)(,([0-9]+|\$|,|\/[^/]+\/))*\s*)?e(\s|$)/.test(Z) || /^e/.test(Z)) {
      return true;
    }
    let G = Z.match(/s\/.*?\/.*?\/(.*?)$/);
    if (G) {
      let Y = G[1] || "";
      if (Y.includes("w") || Y.includes("W")) {
        return true;
      }
      if (Y.includes("e") || Y.includes("E")) {
        return true;
      }
    }
  }
  return false;
}