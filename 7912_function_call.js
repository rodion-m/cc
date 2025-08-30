async call(A, B, Q) {
    let Z;
    if (!Q.trim()) {
      let Y = ZM5(B.messages);
      let I = QM5(new Date());
      if (Y) {
        let W = GM5(Y);
        Z = W ? `${I.substring(0, 10)}-${W}.txt` : `conversation-${I}.txt`;
      } else {
        Z = `conversation-${I}.txt`;
      }
    } else {
      Z = Q.trim();
    }
    let G = await YM5(B);
    return GW1.default.createElement(WmB, {
      content: G,
      defaultFilename: Z,
      onDone: Y => {
        A(Y.message);
      }
    });
  }