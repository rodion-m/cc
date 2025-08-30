function TmB() {
  let [A, B] = IW1.useState(0);
  let [Q, Z] = IW1.useState({
    show: false
  });
  let G = IW1.useCallback((Y, I = {}) => {
    let {
      timeoutMs: W = 8000
    } = I;
    B(J => {
      let X = J + 1;
      Z({
        show: true,
        content: Y
      });
      setTimeout(() => {
        B(F => {
          if (X === F) {
            Z({
              show: false
            });
          }
          return F;
        });
      }, W);
      return X;
    });
  }, []);
  return {
    notification: Q,
    addNotification: G
  };
}