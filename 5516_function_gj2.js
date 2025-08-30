function gj2({
  onPaste: A,
  onInput: B,
  onImagePaste: Q
}) {
  let [Z, G] = Iw.default.useState({
    chunks: [],
    timeoutId: null
  });
  let [Y, I] = Iw.default.useState(false);
  let W = Iw.default.useRef(false);
  let J = Iw.default.useRef(false);
  let X = Iw.default.useRef(true);
  let F = Iw.default.useMemo(() => JQ() === "macos", []);
  Iw.default.useEffect(() => {
    return () => {
      X.current = false;
    };
  }, []);
  let V = Iw.default.useCallback(() => {
    if (!Q || !X.current) {
      return;
    }
    tR1().then(C => {
      if (C && X.current) {
        Q(C.base64, C.mediaType);
      }
    }).catch(C => {
      if (X.current) {
        zA(`Failed to check clipboard for image: ${C}`);
      }
    }).finally(() => {
      if (X.current) {
        I(false);
      }
    });
  }, [Q]);
  let K = ao(V, HQ6);
  let H = Iw.default.useCallback(C => {
    if (C) {
      clearTimeout(C);
    }
    return setTimeout(() => {
      G(({
        chunks: w
      }) => {
        let L = w.join("");
        if (Q && jW0(L)) {
          let N = /\/TemporaryItems\/.*screencaptureui.*\/Screenshot/i.test(L);
          Kj2(L).then(T => {
            if (T) {
              Q(T.base64, T.mediaType);
            } else if (N && F) {
              K();
            } else {
              if (A) {
                A(L);
              }
              I(false);
            }
          });
          return {
            chunks: [],
            timeoutId: null
          };
        }
        if (F && Q && L.length === 0) {
          K();
          return {
            chunks: [],
            timeoutId: null
          };
        }
        if (A) {
          A(L);
        }
        I(false);
        return {
          chunks: [],
          timeoutId: null
        };
      });
    }, zQ6);
  }, [K, F, Q, A]);
  let {
    stdin: z
  } = x_();
  Iw.default.useEffect(() => {
    if (!z) {
      return;
    }
    let C = w => {
      let L = w.toString();
      if (L.includes("[200~")) {
        I(true);
        W.current = true;
        J.current = false;
      }
      if (L.includes("[201~")) {
        I(false);
        if (F && W.current && !J.current && Q) {
          K();
        }
        W.current = false;
        J.current = false;
        G({
          chunks: [],
          timeoutId: null
        });
      }
    };
    z.on("data", C);
    return () => {
      z.off("data", C);
      I(false);
    };
  }, [z, Q, K, F]);
  return {
    wrappedOnInput: (C, w) => {
      if (Y) {
        J.current = true;
      }
      let L = jW0(C);
      if (A && (C.length > oR1 || Z.timeoutId || L || Y)) {
        G(({
          chunks: T,
          timeoutId: M
        }) => {
          return {
            chunks: [...T, C],
            timeoutId: H(M)
          };
        });
        return;
      }
      B(C, w);
      if (C.length > 10) {
        I(false);
      }
    },
    pasteState: Z,
    isPasting: Y
  };
}