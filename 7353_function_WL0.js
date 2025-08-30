function WL0({
  message: A,
  mode: B,
  isConnected: Q,
  messageColor: Z,
  glimmerIndex: G,
  flashOpacity: Y,
  shimmerColor: I
}) {
  if (!A) {
    return null;
  }
  if (Q === false) {
    return CH.createElement(O, {
      color: Z
    }, A, " ");
  }
  return CH.createElement(CH.Fragment, null, A.split("").map((W, J) => {
    if (B === "tool-use") {
      return CH.createElement(GL0, {
        key: J,
        char: W,
        flashOpacity: Y
      });
    } else {
      return CH.createElement(IL0, {
        key: J,
        char: W,
        index: J,
        glimmerIndex: G,
        messageColor: Z,
        shimmerColor: I
      });
    }
  }), CH.createElement(O, {
    color: Z
  }, " "));
}