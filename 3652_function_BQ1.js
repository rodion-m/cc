function BQ1(A, B = false) {
  let Q = A.length;
  let Z = 0;
  let G = "";
  let Y = 0;
  let I = 16;
  let W = 0;
  let J = 0;
  let X = 0;
  let F = 0;
  let V = 0;
  function K(N, T) {
    let M = 0;
    let P = 0;
    while (M < N || !T) {
      let _ = A.charCodeAt(Z);
      if (_ >= 48 && _ <= 57) {
        P = P * 16 + _ - 48;
      } else if (_ >= 65 && _ <= 70) {
        P = P * 16 + _ - 65 + 10;
      } else if (_ >= 97 && _ <= 102) {
        P = P * 16 + _ - 97 + 10;
      } else {
        break;
      }
      Z++;
      M++;
    }
    if (M < N) {
      P = -1;
    }
    return P;
  }
  function H(N) {
    Z = N;
    G = "";
    Y = 0;
    I = 16;
    V = 0;
  }
  function z() {
    let N = Z;
    if (A.charCodeAt(Z) === 48) {
      Z++;
    } else {
      Z++;
      while (Z < A.length && rp(A.charCodeAt(Z))) {
        Z++;
      }
    }
    if (Z < A.length && A.charCodeAt(Z) === 46) {
      Z++;
      if (Z < A.length && rp(A.charCodeAt(Z))) {
        Z++;
        while (Z < A.length && rp(A.charCodeAt(Z))) {
          Z++;
        }
      } else {
        V = 3;
        return A.substring(N, Z);
      }
    }
    let T = Z;
    if (Z < A.length && (A.charCodeAt(Z) === 69 || A.charCodeAt(Z) === 101)) {
      Z++;
      if (Z < A.length && A.charCodeAt(Z) === 43 || A.charCodeAt(Z) === 45) {
        Z++;
      }
      if (Z < A.length && rp(A.charCodeAt(Z))) {
        Z++;
        while (Z < A.length && rp(A.charCodeAt(Z))) {
          Z++;
        }
        T = Z;
      } else {
        V = 3;
      }
    }
    return A.substring(N, T);
  }
  function D() {
    let N = "";
    let T = Z;
    while (true) {
      if (Z >= Q) {
        N += A.substring(T, Z);
        V = 2;
        break;
      }
      let M = A.charCodeAt(Z);
      if (M === 34) {
        N += A.substring(T, Z);
        Z++;
        break;
      }
      if (M === 92) {
        N += A.substring(T, Z);
        Z++;
        if (Z >= Q) {
          V = 2;
          break;
        }
        switch (A.charCodeAt(Z++)) {
          case 34:
            N += "\"";
            break;
          case 92:
            N += "\\";
            break;
          case 47:
            N += "/";
            break;
          case 98:
            N += "\b";
            break;
          case 102:
            N += "\f";
            break;
          case 110:
            N += `
`;
            break;
          case 114:
            N += "\r";
            break;
          case 116:
            N += "\t";
            break;
          case 117:
            let _ = K(4, true);
            if (_ >= 0) {
              N += String.fromCharCode(_);
            } else {
              V = 4;
            }
            break;
          default:
            V = 5;
        }
        T = Z;
        continue;
      }
      if (M >= 0 && M <= 31) {
        if (AQ1(M)) {
          N += A.substring(T, Z);
          V = 2;
          break;
        } else {
          V = 6;
        }
      }
      Z++;
    }
    return N;
  }
  function C() {
    G = "";
    V = 0;
    Y = Z;
    J = W;
    F = X;
    if (Z >= Q) {
      Y = Q;
      return I = 17;
    }
    let N = A.charCodeAt(Z);
    if (Js1(N)) {
      do {
        Z++;
        G += String.fromCharCode(N);
        N = A.charCodeAt(Z);
      } while (Js1(N));
      return I = 15;
    }
    if (AQ1(N)) {
      Z++;
      G += String.fromCharCode(N);
      if (N === 13 && A.charCodeAt(Z) === 10) {
        Z++;
        G += `
`;
      }
      W++;
      X = Z;
      return I = 14;
    }
    switch (N) {
      case 123:
        Z++;
        return I = 1;
      case 125:
        Z++;
        return I = 2;
      case 91:
        Z++;
        return I = 3;
      case 93:
        Z++;
        return I = 4;
      case 58:
        Z++;
        return I = 6;
      case 44:
        Z++;
        return I = 5;
      case 34:
        Z++;
        G = D();
        return I = 10;
      case 47:
        let T = Z - 1;
        if (A.charCodeAt(Z + 1) === 47) {
          Z += 2;
          while (Z < Q) {
            if (AQ1(A.charCodeAt(Z))) {
              break;
            }
            Z++;
          }
          G = A.substring(T, Z);
          return I = 12;
        }
        if (A.charCodeAt(Z + 1) === 42) {
          Z += 2;
          let M = Q - 1;
          let P = false;
          while (Z < M) {
            let _ = A.charCodeAt(Z);
            if (_ === 42 && A.charCodeAt(Z + 1) === 47) {
              Z += 2;
              P = true;
              break;
            }
            Z++;
            if (AQ1(_)) {
              if (_ === 13 && A.charCodeAt(Z) === 10) {
                Z++;
              }
              W++;
              X = Z;
            }
          }
          if (!P) {
            Z++;
            V = 1;
          }
          G = A.substring(T, Z);
          return I = 13;
        }
        G += String.fromCharCode(N);
        Z++;
        return I = 16;
      case 45:
        G += String.fromCharCode(N);
        Z++;
        if (Z === Q || !rp(A.charCodeAt(Z))) {
          return I = 16;
        }
      case 48:
      case 49:
      case 50:
      case 51:
      case 52:
      case 53:
      case 54:
      case 55:
      case 56:
      case 57:
        G += z();
        return I = 11;
      default:
        while (Z < Q && w(N)) {
          Z++;
          N = A.charCodeAt(Z);
        }
        if (Y !== Z) {
          G = A.substring(Y, Z);
          switch (G) {
            case "true":
              return I = 8;
            case "false":
              return I = 9;
            case "null":
              return I = 7;
          }
          return I = 16;
        }
        G += String.fromCharCode(N);
        Z++;
        return I = 16;
    }
  }
  function w(N) {
    if (Js1(N) || AQ1(N)) {
      return false;
    }
    switch (N) {
      case 125:
      case 93:
      case 123:
      case 91:
      case 34:
      case 58:
      case 44:
      case 47:
        return false;
    }
    return true;
  }
  function L() {
    let N;
    do {
      N = C();
    } while (N >= 12 && N <= 15);
    return N;
  }
  return {
    setPosition: H,
    getPosition: () => Z,
    scan: B ? L : C,
    getToken: () => I,
    getTokenValue: () => G,
    getTokenOffset: () => Y,
    getTokenLength: () => Z - Y,
    getTokenStartLine: () => J,
    getTokenStartCharacter: () => Y - F,
    getTokenError: () => V
  };
}