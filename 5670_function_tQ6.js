A => {
  let B = 0;
  let Q = [];
  while (B < A.length) {
    let Z = A[B];
    if (Z === "\\") {
      B++;
      continue;
    }
    if (Z === "{") {
      Q.push({
        type: "brace",
        value: "{"
      });
      B++;
      continue;
    }
    if (Z === "}") {
      Q.push({
        type: "brace",
        value: "}"
      });
      B++;
      continue;
    }
    if (Z === "[") {
      Q.push({
        type: "paren",
        value: "["
      });
      B++;
      continue;
    }
    if (Z === "]") {
      Q.push({
        type: "paren",
        value: "]"
      });
      B++;
      continue;
    }
    if (Z === ":") {
      Q.push({
        type: "separator",
        value: ":"
      });
      B++;
      continue;
    }
    if (Z === ",") {
      Q.push({
        type: "delimiter",
        value: ","
      });
      B++;
      continue;
    }
    if (Z === "\"") {
      let W = "";
      let J = false;
      Z = A[++B];
      while (Z !== "\"") {
        if (B === A.length) {
          J = true;
          break;
        }
        if (Z === "\\") {
          B++;
          if (B === A.length) {
            J = true;
            break;
          }
          W += Z + A[B];
          Z = A[++B];
        } else {
          W += Z;
          Z = A[++B];
        }
      }
      Z = A[++B];
      if (!J) {
        Q.push({
          type: "string",
          value: W
        });
      }
      continue;
    }
    if (Z && /\s/.test(Z)) {
      B++;
      continue;
    }
    let Y = /[0-9]/;
    if (Z && Y.test(Z) || Z === "-" || Z === ".") {
      let W = "";
      if (Z === "-") {
        W += Z;
        Z = A[++B];
      }
      while (Z && Y.test(Z) || Z === ".") {
        W += Z;
        Z = A[++B];
      }
      Q.push({
        type: "number",
        value: W
      });
      continue;
    }
    let I = /[a-z]/i;
    if (Z && I.test(Z)) {
      let W = "";
      while (Z && I.test(Z)) {
        if (B === A.length) {
          break;
        }
        W += Z;
        Z = A[++B];
      }
      if (W == "true" || W == "false" || W === "null") {
        Q.push({
          type: "name",
          value: W
        });
      } else {
        B++;
        continue;
      }
      continue;
    }
    B++;
  }
  return Q;
}