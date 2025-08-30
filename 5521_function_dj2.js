function dj2() {
  let [A, B] = JP.useState(mW0);
  let [Q, Z] = JP.useState(false);
  let G = JP.useCallback(I => {
    B(I);
    Z(false);
  }, []);
  JP.useEffect(() => {
    if (!process.stdout.isTTY) {
      return;
    }
    Lu.add(G);
    if (Lu.size === 1) {
      process.stdout.write("[?1004h");
      process.stdin.on("data", dW0);
    }
    return () => {
      Lu.delete(G);
      if (Lu.size === 0) {
        process.stdin.off("data", dW0);
        process.stdout.write("[?1004l");
      }
    };
  }, [G]);
  JP.useEffect(() => {
    if (!A && Q) {
      J1("tengu_typing_without_terminal_focus", {});
    }
  }, [A, Q]);
  let Y = JP.useCallback((I, W) => {
    if (I === "[I" || I === "[O" || I === "[I" || I === "[O") {
      return "";
    }
    if ((I || W) && !A) {
      Z(true);
    }
    return I;
  }, [A]);
  return {
    isFocused: A || Q,
    filterFocusSequences: Y
  };
}