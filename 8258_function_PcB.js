function PcB({
  maxBufferSize: A,
  debounceMs: B
}) {
  let [Q, Z] = EO.useState([]);
  let [G, Y] = EO.useState(-1);
  let I = EO.useRef(0);
  let W = EO.useRef(null);
  let J = EO.useCallback((K, H, z = {}) => {
    let D = Date.now();
    if (W.current) {
      clearTimeout(W.current);
      W.current = null;
    }
    if (D - I.current < B) {
      W.current = setTimeout(() => {
        J(K, H, z);
      }, B);
      return;
    }
    I.current = D;
    Z(C => {
      let w = G >= 0 ? C.slice(0, G + 1) : C;
      let L = w[w.length - 1];
      if (L && L.text === K) {
        return w;
      }
      let N = [...w, {
        text: K,
        cursorOffset: H,
        pastedContents: z,
        timestamp: D
      }];
      if (N.length > A) {
        return N.slice(-A);
      }
      return N;
    });
    Y(C => {
      let w = C >= 0 ? C + 1 : Q.length;
      return Math.min(w, A - 1);
    });
  }, [B, A, G, Q.length]);
  let X = EO.useCallback(() => {
    if (G < 0 || Q.length === 0) {
      return;
    }
    let K = Math.max(0, G - 1);
    let H = Q[K];
    if (H) {
      Y(K);
      return H;
    }
    return;
  }, [Q, G]);
  let F = EO.useCallback(() => {
    Z([]);
    Y(-1);
    I.current = 0;
    if (W.current) {
      clearTimeout(W.current);
      W.current = null;
    }
  }, [I, W]);
  let V = G > 0 && Q.length > 1;
  return {
    pushToBuffer: J,
    undo: X,
    canUndo: V,
    clearBuffer: F
  };
}