function gh1({
  input: A,
  progress: B
}) {
  return hh1.default.createElement(k, {
    flexDirection: "column",
    marginTop: 1
  }, hh1.default.createElement(bh1, {
    addMargin: false,
    param: {
      text: `<bash-input>${A}</bash-input>`,
      type: "text"
    }
  }), B ? hh1.default.createElement(Ky1, {
    lastLines: B.output,
    elapsedTimeSeconds: B.elapsedTimeSeconds,
    totalLines: B.totalLines
  }) : yQ.renderToolUseProgressMessage([]));
}