renderToolUseProgressMessage(A) {
    let B = A.at(-1);
    if (!B || !B.data || !B.data.output) {
      return g3.createElement(jA, {
        height: 1
      }, g3.createElement(O, {
        color: "secondaryText"
      }, "Running…"));
    }
    let Q = B.data;
    return g3.createElement(Ky1, {
      lastLines: Q.output,
      elapsedTimeSeconds: Q.elapsedTimeSeconds,
      totalLines: Q.totalLines
    });
  }