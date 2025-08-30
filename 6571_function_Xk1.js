function Xk1(A) {
  if (typeof A == "function") {
    throw new TypeError("`callbacks` must be an object, got a function instead. Did you mean `{onEvent: fn}`?");
  }
  let {
    onEvent: B = KD0,
    onError: Q = KD0,
    onRetry: Z = KD0,
    onComment: G
  } = A;
  let Y = "";
  let I = true;
  let W;
  let J = "";
  let X = "";
  function F(D) {
    let C = I ? D.replace(/^\xEF\xBB\xBF/, "") : D;
    let [w, L] = D_6(`${Y}${C}`);
    for (let N of w) {
      V(N);
    }
    Y = L;
    I = false;
  }
  function V(D) {
    if (D === "") {
      H();
      return;
    }
    if (D.startsWith(":")) {
      if (G) {
        G(D.slice(D.startsWith(": ") ? 2 : 1));
      }
      return;
    }
    let C = D.indexOf(":");
    if (C !== -1) {
      let w = D.slice(0, C);
      let L = D[C + 1] === " " ? 2 : 1;
      let N = D.slice(C + L);
      K(w, N, D);
      return;
    }
    K(D, "", D);
  }
  function K(D, C, w) {
    switch (D) {
      case "event":
        X = C;
        break;
      case "data":
        J = `${J}${C}
`;
        break;
      case "id":
        W = C.includes("\0") ? undefined : C;
        break;
      case "retry":
        if (/^\d+$/.test(C)) {
          Z(parseInt(C, 10));
        } else {
          Q(new HD0(`Invalid \`retry\` value: "${C}"`, {
            type: "invalid-retry",
            value: C,
            line: w
          }));
        }
        break;
      default:
        Q(new HD0(`Unknown field "${D.length > 20 ? `${D.slice(0, 20)}…` : D}"`, {
          type: "unknown-field",
          field: D,
          value: C,
          line: w
        }));
        break;
    }
  }
  function H() {
    if (J.length > 0) {
      B({
        id: W,
        event: X || undefined,
        data: J.endsWith(`
`) ? J.slice(0, -1) : J
      });
    }
    W = undefined;
    J = "";
    X = "";
  }
  function z(D = {}) {
    if (Y && D.consume) {
      V(Y);
    }
    I = true;
    W = undefined;
    J = "";
    X = "";
    Y = "";
  }
  return {
    feed: F,
    reset: z
  };
}