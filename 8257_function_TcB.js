function TcB(A, B) {
  let Q = Pg1.useRef();
  Pg1.useEffect(() => {
    let Z = JH(A);
    if (Q.current !== Z) {
      Q.current = Z;
    }
    if (Z) {
      Z.client.setNotificationHandler(ZT5, G => {
        if (Q.current !== Z) {
          return;
        }
        try {
          let Y = G.params;
          let I = Y.lineStart !== undefined ? Y.lineStart + 1 : undefined;
          let W = Y.lineEnd !== undefined ? Y.lineEnd + 1 : undefined;
          B({
            filePath: Y.filePath,
            lineStart: I,
            lineEnd: W
          });
        } catch (Y) {
          w1(Y);
        }
      });
    }
  }, [A, B]);
}