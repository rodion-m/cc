function mmB({
  userMessage: A,
  color: B,
  isCurrent: Q,
  paddingRight: Z
}) {
  let {
    columns: G
  } = CQ();
  if (Q) {
    return ZA.createElement(k, {
      width: "100%"
    }, ZA.createElement(O, {
      italic: true,
      color: B
    }, "(current)"));
  }
  let Y = A.message.content;
  let I = typeof Y === "string" ? Y.trim() : Y[Y.length - 1]?.type === "text" ? Y[Y.length - 1].text.trim() : "(no prompt)";
  if (w_1(I)) {
    return ZA.createElement(k, {
      width: "100%"
    }, ZA.createElement(O, {
      italic: true,
      color: B
    }, "((empty message))"));
  }
  if (I.includes("<bash-input>")) {
    let W = T4(I, "bash-input");
    if (W) {
      return ZA.createElement(k, {
        flexDirection: "column",
        width: "100%"
      }, ZA.createElement(k, null, ZA.createElement(O, {
        color: "bashBorder"
      }, "!"), ZA.createElement(O, {
        color: B
      }, " ", W)));
    }
  }
  if (I.includes("<command-message>")) {
    let W = T4(I, "command-message");
    let J = T4(I, "command-args");
    if (W) {
      return ZA.createElement(k, {
        flexDirection: "column",
        width: "100%"
      }, ZA.createElement(O, {
        color: B
      }, "/", W, " ", J));
    }
  }
  return ZA.createElement(k, {
    flexDirection: "row",
    width: "100%"
  }, ZA.createElement(k, {
    flexDirection: "column"
  }, ZA.createElement(O, {
    color: B,
    wrap: "wrap"
  }, ti(I, G - Z, true))));
}