SE9 => {
  var We1 = TC1();
  var wE9 = {
    allowBooleanAttributes: false,
    unpairedTags: []
  };
  SE9.validate = function (A, B) {
    B = Object.assign({}, wE9, B);
    let Q = [];
    let Z = false;
    let G = false;
    if (A[0] === "﻿") {
      A = A.substr(1);
    }
    for (let Y = 0; Y < A.length; Y++) {
      if (A[Y] === "<" && A[Y + 1] === "?") {
        Y += 2;
        Y = T$A(A, Y);
        if (Y.err) {
          return Y;
        }
      } else if (A[Y] === "<") {
        let I = Y;
        Y++;
        if (A[Y] === "!") {
          Y = P$A(A, Y);
          continue;
        } else {
          let W = false;
          if (A[Y] === "/") {
            W = true;
            Y++;
          }
          let J = "";
          for (; Y < A.length && A[Y] !== ">" && A[Y] !== " " && A[Y] !== "\t" && A[Y] !== `
` && A[Y] !== "\r"; Y++) {
            J += A[Y];
          }
          J = J.trim();
          if (J[J.length - 1] === "/") {
            J = J.substring(0, J.length - 1);
            Y--;
          }
          if (!PE9(J)) {
            let V;
            if (J.trim().length === 0) {
              V = "Invalid space after '<'.";
            } else {
              V = "Tag '" + J + "' is an invalid name.";
            }
            return tG("InvalidTag", V, rF(A, Y));
          }
          let X = LE9(A, Y);
          if (X === false) {
            return tG("InvalidAttr", "Attributes for '" + J + "' have open quote.", rF(A, Y));
          }
          let F = X.value;
          Y = X.index;
          if (F[F.length - 1] === "/") {
            let V = Y - F.length;
            F = F.substring(0, F.length - 1);
            let K = S$A(F, B);
            if (K === true) {
              Z = true;
            } else {
              return tG(K.err.code, K.err.msg, rF(A, V + K.err.line));
            }
          } else if (W) {
            if (!X.tagClosed) {
              return tG("InvalidTag", "Closing tag '" + J + "' doesn't have proper closing.", rF(A, Y));
            } else if (F.trim().length > 0) {
              return tG("InvalidTag", "Closing tag '" + J + "' can't have attributes or invalid starting.", rF(A, I));
            } else if (Q.length === 0) {
              return tG("InvalidTag", "Closing tag '" + J + "' has not been opened.", rF(A, I));
            } else {
              let V = Q.pop();
              if (J !== V.tagName) {
                let K = rF(A, V.tagStartPos);
                return tG("InvalidTag", "Expected closing tag '" + V.tagName + "' (opened in line " + K.line + ", col " + K.col + ") instead of closing tag '" + J + "'.", rF(A, I));
              }
              if (Q.length == 0) {
                G = true;
              }
            }
          } else {
            let V = S$A(F, B);
            if (V !== true) {
              return tG(V.err.code, V.err.msg, rF(A, Y - F.length + V.err.line));
            }
            if (G === true) {
              return tG("InvalidXml", "Multiple possible root nodes found.", rF(A, Y));
            } else if (B.unpairedTags.indexOf(J) !== -1) ;else {
              Q.push({
                tagName: J,
                tagStartPos: I
              });
            }
            Z = true;
          }
          for (Y++; Y < A.length; Y++) {
            if (A[Y] === "<") {
              if (A[Y + 1] === "!") {
                Y++;
                Y = P$A(A, Y);
                continue;
              } else if (A[Y + 1] === "?") {
                Y = T$A(A, ++Y);
                if (Y.err) {
                  return Y;
                }
              } else {
                break;
              }
            } else if (A[Y] === "&") {
              let V = RE9(A, Y);
              if (V == -1) {
                return tG("InvalidChar", "char '&' is not expected.", rF(A, Y));
              }
              Y = V;
            } else if (G === true && !R$A(A[Y])) {
              return tG("InvalidXml", "Extra text at the end", rF(A, Y));
            }
          }
          if (A[Y] === "<") {
            Y--;
          }
        }
      } else {
        if (R$A(A[Y])) {
          continue;
        }
        return tG("InvalidChar", "char '" + A[Y] + "' is not expected.", rF(A, Y));
      }
    }
    if (!Z) {
      return tG("InvalidXml", "Start tag expected.", 1);
    } else if (Q.length == 1) {
      return tG("InvalidTag", "Unclosed tag '" + Q[0].tagName + "'.", rF(A, Q[0].tagStartPos));
    } else if (Q.length > 0) {
      return tG("InvalidXml", "Invalid '" + JSON.stringify(Q.map(Y => Y.tagName), null, 4).replace(/\r?\n/g, "") + "' found.", {
        line: 1,
        col: 1
      });
    }
    return true;
  };
  function R$A(A) {
    return A === " " || A === "\t" || A === `
` || A === "\r";
  }
  function T$A(A, B) {
    let Q = B;
    for (; B < A.length; B++) {
      if (A[B] == "?" || A[B] == " ") {
        let Z = A.substr(Q, B - Q);
        if (B > 5 && Z === "xml") {
          return tG("InvalidXml", "XML declaration allowed only at the start of the document.", rF(A, B));
        } else if (A[B] == "?" && A[B + 1] == ">") {
          B++;
          break;
        } else {
          continue;
        }
      }
    }
    return B;
  }
  function P$A(A, B) {
    if (A.length > B + 5 && A[B + 1] === "-" && A[B + 2] === "-") {
      for (B += 3; B < A.length; B++) {
        if (A[B] === "-" && A[B + 1] === "-" && A[B + 2] === ">") {
          B += 2;
          break;
        }
      }
    } else if (A.length > B + 8 && A[B + 1] === "D" && A[B + 2] === "O" && A[B + 3] === "C" && A[B + 4] === "T" && A[B + 5] === "Y" && A[B + 6] === "P" && A[B + 7] === "E") {
      let Q = 1;
      for (B += 8; B < A.length; B++) {
        if (A[B] === "<") {
          Q++;
        } else if (A[B] === ">") {
          Q--;
          if (Q === 0) {
            break;
          }
        }
      }
    } else if (A.length > B + 9 && A[B + 1] === "[" && A[B + 2] === "C" && A[B + 3] === "D" && A[B + 4] === "A" && A[B + 5] === "T" && A[B + 6] === "A" && A[B + 7] === "[") {
      for (B += 8; B < A.length; B++) {
        if (A[B] === "]" && A[B + 1] === "]" && A[B + 2] === ">") {
          B += 2;
          break;
        }
      }
    }
    return B;
  }
  var qE9 = "\"";
  var NE9 = "'";
  function LE9(A, B) {
    let Q = "";
    let Z = "";
    let G = false;
    for (; B < A.length; B++) {
      if (A[B] === qE9 || A[B] === NE9) {
        if (Z === "") {
          Z = A[B];
        } else if (Z !== A[B]) ;else {
          Z = "";
        }
      } else if (A[B] === ">") {
        if (Z === "") {
          G = true;
          break;
        }
      }
      Q += A[B];
    }
    if (Z !== "") {
      return false;
    }
    return {
      value: Q,
      index: B,
      tagClosed: G
    };
  }
  var ME9 = new RegExp(`(\\s*)([^\\s=]+)(\\s*=)?(\\s*(['"])(([\\s\\S])*?)\\5)?`, "g");
  function S$A(A, B) {
    let Q = We1.getAllMatches(A, ME9);
    let Z = {};
    for (let G = 0; G < Q.length; G++) {
      if (Q[G][1].length === 0) {
        return tG("InvalidAttr", "Attribute '" + Q[G][2] + "' has no space in starting.", P91(Q[G]));
      } else if (Q[G][3] !== undefined && Q[G][4] === undefined) {
        return tG("InvalidAttr", "Attribute '" + Q[G][2] + "' is without value.", P91(Q[G]));
      } else if (Q[G][3] === undefined && !B.allowBooleanAttributes) {
        return tG("InvalidAttr", "boolean attribute '" + Q[G][2] + "' is not allowed.", P91(Q[G]));
      }
      let Y = Q[G][2];
      if (!TE9(Y)) {
        return tG("InvalidAttr", "Attribute '" + Y + "' is an invalid name.", P91(Q[G]));
      }
      if (!Z.hasOwnProperty(Y)) {
        Z[Y] = 1;
      } else {
        return tG("InvalidAttr", "Attribute '" + Y + "' is repeated.", P91(Q[G]));
      }
    }
    return true;
  }
  function OE9(A, B) {
    let Q = /\d/;
    if (A[B] === "x") {
      B++;
      Q = /[\da-fA-F]/;
    }
    for (; B < A.length; B++) {
      if (A[B] === ";") {
        return B;
      }
      if (!A[B].match(Q)) {
        break;
      }
    }
    return -1;
  }
  function RE9(A, B) {
    B++;
    if (A[B] === ";") {
      return -1;
    }
    if (A[B] === "#") {
      B++;
      return OE9(A, B);
    }
    let Q = 0;
    for (; B < A.length; B++, Q++) {
      if (A[B].match(/\w/) && Q < 20) {
        continue;
      }
      if (A[B] === ";") {
        break;
      }
      return -1;
    }
    return B;
  }
  function tG(A, B, Q) {
    return {
      err: {
        code: A,
        msg: B,
        line: Q.line || Q,
        col: Q.col
      }
    };
  }
  function TE9(A) {
    return We1.isName(A);
  }
  function PE9(A) {
    return We1.isName(A);
  }
  function rF(A, B) {
    let Q = A.substring(0, B).split(/\r?\n/);
    return {
      line: Q.length,
      col: Q[Q.length - 1].length + 1
    };
  }
  function P91(A) {
    return A.startIndex + A[1].length;
  }
}