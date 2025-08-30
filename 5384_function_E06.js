(A, B = {}) => {
  let {
    stdin: Q,
    setRawMode: Z,
    internal_exitOnCtrlC: G,
    internal_eventEmitter: Y
  } = x_();
  JW0.useEffect(() => {
    if (B.isActive === false) {
      return;
    }
    Z(true);
    return () => {
      Z(false);
    };
  }, [B.isActive, Z]);
  JW0.useEffect(() => {
    if (B.isActive === false) {
      return;
    }
    let I = W => {
      let J = {
        upArrow: W.name === "up",
        downArrow: W.name === "down",
        leftArrow: W.name === "left",
        rightArrow: W.name === "right",
        pageDown: W.name === "pagedown",
        pageUp: W.name === "pageup",
        home: W.name === "home",
        end: W.name === "end",
        return: W.name === "return",
        escape: W.name === "escape",
        fn: W.fn,
        ctrl: W.ctrl,
        shift: W.shift,
        tab: W.name === "tab",
        backspace: W.name === "backspace",
        delete: W.name === "delete",
        meta: W.meta || W.name === "escape" || W.option
      };
      let X = W.ctrl ? W.name : W.sequence;
      if (X === undefined) {
        return;
      }
      if (W.name && EP2.includes(W.name)) {
        X = "";
      }
      if (X.startsWith("")) {
        X = X.slice(1);
      }
      if (X.length === 1 && typeof X[0] === "string" && X[0].toUpperCase() === X[0]) {
        J.shift = true;
      }
      if (X !== "c" || !J.ctrl || !G) {
        Hu.batchedUpdates(() => {
          A(X, J);
        });
      }
    };
    Y?.on("input", I);
    return () => {
      Y?.removeListener("input", I);
    };
  }, [B.isActive, Q, G, A]);
}