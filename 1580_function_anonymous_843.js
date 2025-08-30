(AK8, v$A) => {
  var vE9 = TC1();
  function bE9(A, B) {
    let Q = {};
    if (A[B + 3] === "O" && A[B + 4] === "C" && A[B + 5] === "T" && A[B + 6] === "Y" && A[B + 7] === "P" && A[B + 8] === "E") {
      B = B + 9;
      let Z = 1;
      let G = false;
      let Y = false;
      let I = "";
      for (; B < A.length; B++) {
        if (A[B] === "<" && !Y) {
          if (G && gE9(A, B)) {
            B += 7;
            [entityName, val, B] = fE9(A, B + 1);
            if (val.indexOf("&") === -1) {
              Q[cE9(entityName)] = {
                regx: RegExp(`&${entityName};`, "g"),
                val
              };
            }
          } else if (G && uE9(A, B)) {
            B += 8;
          } else if (G && mE9(A, B)) {
            B += 8;
          } else if (G && dE9(A, B)) {
            B += 9;
          } else if (hE9) {
            Y = true;
          } else {
            throw new Error("Invalid DOCTYPE");
          }
          Z++;
          I = "";
        } else if (A[B] === ">") {
          if (Y) {
            if (A[B - 1] === "-" && A[B - 2] === "-") {
              Y = false;
              Z--;
            }
          } else {
            Z--;
          }
          if (Z === 0) {
            break;
          }
        } else if (A[B] === "[") {
          G = true;
        } else {
          I += A[B];
        }
      }
      if (Z !== 0) {
        throw new Error("Unclosed DOCTYPE");
      }
    } else {
      throw new Error("Invalid Tag instead of DOCTYPE");
    }
    return {
      entities: Q,
      i: B
    };
  }
  function fE9(A, B) {
    let Q = "";
    for (; B < A.length && A[B] !== "'" && A[B] !== "\""; B++) {
      Q += A[B];
    }
    Q = Q.trim();
    if (Q.indexOf(" ") !== -1) {
      throw new Error("External entites are not supported");
    }
    let Z = A[B++];
    let G = "";
    for (; B < A.length && A[B] !== Z; B++) {
      G += A[B];
    }
    return [Q, G, B];
  }
  function hE9(A, B) {
    if (A[B + 1] === "!" && A[B + 2] === "-" && A[B + 3] === "-") {
      return true;
    }
    return false;
  }
  function gE9(A, B) {
    if (A[B + 1] === "!" && A[B + 2] === "E" && A[B + 3] === "N" && A[B + 4] === "T" && A[B + 5] === "I" && A[B + 6] === "T" && A[B + 7] === "Y") {
      return true;
    }
    return false;
  }
  function uE9(A, B) {
    if (A[B + 1] === "!" && A[B + 2] === "E" && A[B + 3] === "L" && A[B + 4] === "E" && A[B + 5] === "M" && A[B + 6] === "E" && A[B + 7] === "N" && A[B + 8] === "T") {
      return true;
    }
    return false;
  }
  function mE9(A, B) {
    if (A[B + 1] === "!" && A[B + 2] === "A" && A[B + 3] === "T" && A[B + 4] === "T" && A[B + 5] === "L" && A[B + 6] === "I" && A[B + 7] === "S" && A[B + 8] === "T") {
      return true;
    }
    return false;
  }
  function dE9(A, B) {
    if (A[B + 1] === "!" && A[B + 2] === "N" && A[B + 3] === "O" && A[B + 4] === "T" && A[B + 5] === "A" && A[B + 6] === "T" && A[B + 7] === "I" && A[B + 8] === "O" && A[B + 9] === "N") {
      return true;
    }
    return false;
  }
  function cE9(A) {
    if (vE9.isName(A)) {
      return A;
    } else {
      throw new Error(`Invalid entity name ${A}`);
    }
  }
  v$A.exports = bE9;
}