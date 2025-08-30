async function xPB(A, B, Q) {
  if (!(await TF5(A, Q))) {
    return {
      messages: A,
      wasCompacted: false
    };
  }
  try {
    let {
      messagesAfterCompacting: G,
      userDisplayMessage: Y,
      preCompactTokenCount: I,
      postCompactTokenCount: W
    } = await Hb1(A, B, true, undefined, true);
    if (Y) {
      G.push(C7(Y, "info"));
    }
    return {
      messages: G,
      wasCompacted: true,
      preCompactTokenCount: I,
      postCompactTokenCount: W
    };
  } catch (G) {
    if (!GQ1(G, yY1)) {
      w1(G instanceof Error ? G : new Error(String(G)));
    }
    return {
      messages: A,
      wasCompacted: false
    };
  }
}