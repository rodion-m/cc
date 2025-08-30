(f_8, dR2) => {
  var {
    tokenChars: o81
  } = Po();
  function hL(A, B, Q) {
    if (A[B] === undefined) {
      A[B] = [Q];
    } else {
      A[B].push(Q);
    }
  }
  function Ce4(A) {
    let B = Object.create(null);
    let Q = Object.create(null);
    let Z = false;
    let G = false;
    let Y = false;
    let I;
    let W;
    let J = -1;
    let X = -1;
    let F = -1;
    let V = 0;
    for (; V < A.length; V++) {
      X = A.charCodeAt(V);
      if (I === undefined) {
        if (F === -1 && o81[X] === 1) {
          if (J === -1) {
            J = V;
          }
        } else if (V !== 0 && (X === 32 || X === 9)) {
          if (F === -1 && J !== -1) {
            F = V;
          }
        } else if (X === 59 || X === 44) {
          if (J === -1) {
            throw new SyntaxError(`Unexpected character at index ${V}`);
          }
          if (F === -1) {
            F = V;
          }
          let H = A.slice(J, F);
          if (X === 44) {
            hL(B, H, Q);
            Q = Object.create(null);
          } else {
            I = H;
          }
          J = F = -1;
        } else {
          throw new SyntaxError(`Unexpected character at index ${V}`);
        }
      } else if (W === undefined) {
        if (F === -1 && o81[X] === 1) {
          if (J === -1) {
            J = V;
          }
        } else if (X === 32 || X === 9) {
          if (F === -1 && J !== -1) {
            F = V;
          }
        } else if (X === 59 || X === 44) {
          if (J === -1) {
            throw new SyntaxError(`Unexpected character at index ${V}`);
          }
          if (F === -1) {
            F = V;
          }
          hL(Q, A.slice(J, F), true);
          if (X === 44) {
            hL(B, I, Q);
            Q = Object.create(null);
            I = undefined;
          }
          J = F = -1;
        } else if (X === 61 && J !== -1 && F === -1) {
          W = A.slice(J, V);
          J = F = -1;
        } else {
          throw new SyntaxError(`Unexpected character at index ${V}`);
        }
      } else if (G) {
        if (o81[X] !== 1) {
          throw new SyntaxError(`Unexpected character at index ${V}`);
        }
        if (J === -1) {
          J = V;
        } else if (!Z) {
          Z = true;
        }
        G = false;
      } else if (Y) {
        if (o81[X] === 1) {
          if (J === -1) {
            J = V;
          }
        } else if (X === 34 && J !== -1) {
          Y = false;
          F = V;
        } else if (X === 92) {
          G = true;
        } else {
          throw new SyntaxError(`Unexpected character at index ${V}`);
        }
      } else if (X === 34 && A.charCodeAt(V - 1) === 61) {
        Y = true;
      } else if (F === -1 && o81[X] === 1) {
        if (J === -1) {
          J = V;
        }
      } else if (J !== -1 && (X === 32 || X === 9)) {
        if (F === -1) {
          F = V;
        }
      } else if (X === 59 || X === 44) {
        if (J === -1) {
          throw new SyntaxError(`Unexpected character at index ${V}`);
        }
        if (F === -1) {
          F = V;
        }
        let H = A.slice(J, F);
        if (Z) {
          H = H.replace(/\\/g, "");
          Z = false;
        }
        hL(Q, W, H);
        if (X === 44) {
          hL(B, I, Q);
          Q = Object.create(null);
          I = undefined;
        }
        W = undefined;
        J = F = -1;
      } else {
        throw new SyntaxError(`Unexpected character at index ${V}`);
      }
    }
    if (J === -1 || Y || X === 32 || X === 9) {
      throw new SyntaxError("Unexpected end of input");
    }
    if (F === -1) {
      F = V;
    }
    let K = A.slice(J, F);
    if (I === undefined) {
      hL(B, K, Q);
    } else {
      if (W === undefined) {
        hL(Q, K, true);
      } else if (Z) {
        hL(Q, W, K.replace(/\\/g, ""));
      } else {
        hL(Q, W, K);
      }
      hL(B, I, Q);
    }
    return B;
  }
  function Ue4(A) {
    return Object.keys(A).map(B => {
      let Q = A[B];
      if (!Array.isArray(Q)) {
        Q = [Q];
      }
      return Q.map(Z => {
        return [B].concat(Object.keys(Z).map(G => {
          let Y = Z[G];
          if (!Array.isArray(Y)) {
            Y = [Y];
          }
          return Y.map(I => I === true ? G : `${G}=${I}`).join("; ");
        })).join("; ");
      }).join(", ");
    }).join(", ");
  }
  dR2.exports = {
    format: Ue4,
    parse: Ce4
  };
}