function $dB(A, B, Q, Z) {
  let [G, Y] = TT0.useState(0);
  let [I, W] = TT0.useState(undefined);
  let J = z => {
    if (z.startsWith("!")) {
      return "bash";
    }
    if (z.startsWith("#")) {
      return "memory";
    }
    return "prompt";
  };
  let X = (z, D, C, w = false) => {
    A(z, D, C);
    Z?.(w ? 0 : z.length);
  };
  let F = (z, D = false) => {
    if (!z) {
      return;
    }
    let C = J(z.display);
    let w = C === "bash" || C === "memory" ? z.display.slice(1) : z.display;
    X(w, C, z.pastedContents, D);
  };
  function V() {
    let z = IT1();
    if (G >= z.length) {
      return;
    }
    if (G === 0) {
      let D = B.trim() !== "";
      W(D ? {
        display: B,
        pastedContents: Q
      } : undefined);
    }
    Y(G + 1);
    F(z[G], true);
  }
  function K() {
    if (G > 1) {
      Y(G - 1);
      F(IT1()[G - 2]);
    } else if (G === 1) {
      Y(0);
      if (I) {
        F(I);
      } else {
        X("", "prompt", {});
      }
    }
    return G <= 0;
  }
  function H() {
    W(undefined);
    Y(0);
  }
  return {
    historyIndex: G,
    setHistoryIndex: Y,
    onHistoryUp: V,
    onHistoryDown: K,
    resetHistory: H
  };
}