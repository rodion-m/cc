function Ks1(A, B, Q = ZQ1.DEFAULT) {
  let Z = BQ1(A, false);
  let G = [];
  function Y(o) {
    if (o) {
      return () => o(Z.getTokenOffset(), Z.getTokenLength(), Z.getTokenStartLine(), Z.getTokenStartCharacter());
    } else {
      return () => true;
    }
  }
  function I(o) {
    if (o) {
      return () => o(Z.getTokenOffset(), Z.getTokenLength(), Z.getTokenStartLine(), Z.getTokenStartCharacter(), () => G.slice());
    } else {
      return () => true;
    }
  }
  function W(o) {
    if (o) {
      return m => o(m, Z.getTokenOffset(), Z.getTokenLength(), Z.getTokenStartLine(), Z.getTokenStartCharacter());
    } else {
      return () => true;
    }
  }
  function J(o) {
    if (o) {
      return m => o(m, Z.getTokenOffset(), Z.getTokenLength(), Z.getTokenStartLine(), Z.getTokenStartCharacter(), () => G.slice());
    } else {
      return () => true;
    }
  }
  let X = I(B.onObjectBegin);
  let F = J(B.onObjectProperty);
  let V = Y(B.onObjectEnd);
  let K = I(B.onArrayBegin);
  let H = Y(B.onArrayEnd);
  let z = J(B.onLiteralValue);
  let D = W(B.onSeparator);
  let C = Y(B.onComment);
  let w = W(B.onError);
  let L = Q && Q.disallowComments;
  let N = Q && Q.allowTrailingComma;
  function T() {
    while (true) {
      let o = Z.scan();
      switch (Z.getTokenError()) {
        case 4:
          M(14);
          break;
        case 5:
          M(15);
          break;
        case 3:
          M(13);
          break;
        case 1:
          if (!L) {
            M(11);
          }
          break;
        case 2:
          M(12);
          break;
        case 6:
          M(16);
          break;
      }
      switch (o) {
        case 12:
        case 13:
          if (L) {
            M(10);
          } else {
            C();
          }
          break;
        case 16:
          M(1);
          break;
        case 15:
        case 14:
          break;
        default:
          return o;
      }
    }
  }
  function M(o, m = [], S = []) {
    w(o);
    if (m.length + S.length > 0) {
      let a = Z.getToken();
      while (a !== 17) {
        if (m.indexOf(a) !== -1) {
          T();
          break;
        } else if (S.indexOf(a) !== -1) {
          break;
        }
        a = T();
      }
    }
  }
  function P(o) {
    let m = Z.getTokenValue();
    if (o) {
      z(m);
    } else {
      F(m);
      G.push(m);
    }
    T();
    return true;
  }
  function _() {
    switch (Z.getToken()) {
      case 11:
        let o = Z.getTokenValue();
        let m = Number(o);
        if (isNaN(m)) {
          M(2);
          m = 0;
        }
        z(m);
        break;
      case 7:
        z(null);
        break;
      case 8:
        z(true);
        break;
      case 9:
        z(false);
        break;
      default:
        return false;
    }
    T();
    return true;
  }
  function b() {
    if (Z.getToken() !== 10) {
      M(3, [], [2, 5]);
      return false;
    }
    P(false);
    if (Z.getToken() === 6) {
      D(":");
      T();
      if (!u()) {
        M(4, [], [2, 5]);
      }
    } else {
      M(5, [], [2, 5]);
    }
    G.pop();
    return true;
  }
  function j() {
    X();
    T();
    let o = false;
    while (Z.getToken() !== 2 && Z.getToken() !== 17) {
      if (Z.getToken() === 5) {
        if (!o) {
          M(4, [], []);
        }
        D(",");
        T();
        if (Z.getToken() === 2 && N) {
          break;
        }
      } else if (o) {
        M(6, [], []);
      }
      if (!b()) {
        M(4, [], [2, 5]);
      }
      o = true;
    }
    V();
    if (Z.getToken() !== 2) {
      M(7, [2], []);
    } else {
      T();
    }
    return true;
  }
  function l() {
    K();
    T();
    let o = true;
    let m = false;
    while (Z.getToken() !== 4 && Z.getToken() !== 17) {
      if (Z.getToken() === 5) {
        if (!m) {
          M(4, [], []);
        }
        D(",");
        T();
        if (Z.getToken() === 4 && N) {
          break;
        }
      } else if (m) {
        M(6, [], []);
      }
      if (o) {
        G.push(0);
        o = false;
      } else {
        G[G.length - 1]++;
      }
      if (!u()) {
        M(4, [], [4, 5]);
      }
      m = true;
    }
    H();
    if (!o) {
      G.pop();
    }
    if (Z.getToken() !== 4) {
      M(8, [4], []);
    } else {
      T();
    }
    return true;
  }
  function u() {
    switch (Z.getToken()) {
      case 3:
        return l();
      case 1:
        return j();
      case 10:
        return P(true);
      default:
        return _();
    }
  }
  T();
  if (Z.getToken() === 17) {
    if (Q.allowEmptyContent) {
      return true;
    }
    M(4, [], []);
    return false;
  }
  if (!u()) {
    M(4, [], []);
    return false;
  }
  if (Z.getToken() !== 17) {
    M(9, [], []);
  }
  return true;
}