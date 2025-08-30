function dcB(A, B) {
  let Q = wW1.useRef(false);
  let Z = wW1.useRef(null);
  wW1.useEffect(() => {
    let G = JH(A);
    if (Z.current !== G) {
      Q.current = false;
      Z.current = G || null;
      B({
        lineCount: 0,
        lineStart: undefined,
        text: undefined,
        filePath: undefined
      });
    }
    if (Q.current || !G) {
      return;
    }
    let Y = I => {
      if (I.selection?.start && I.selection?.end) {
        let {
          start: W,
          end: J
        } = I.selection;
        let X = J.line - W.line + 1;
        if (J.character === 0) {
          X--;
        }
        let F = {
          lineCount: X,
          lineStart: W.line,
          text: I.text,
          filePath: I.filePath
        };
        B(F);
      }
    };
    G.client.setNotificationHandler(KT5, I => {
      if (Z.current !== G) {
        return;
      }
      try {
        let W = I.params;
        if (W.selection && W.selection.start && W.selection.end) {
          Y(W);
        } else if (W.text !== undefined) {
          Y({
            selection: null,
            text: W.text,
            filePath: W.filePath
          });
        }
      } catch (W) {
        w1(W);
      }
    });
    Q.current = true;
  }, [A, B]);
}