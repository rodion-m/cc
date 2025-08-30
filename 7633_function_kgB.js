function kgB(A) {
  let B = {
    PreToolUse: {},
    PostToolUse: {},
    Notification: {},
    UserPromptSubmit: {},
    SessionStart: {},
    SessionEnd: {},
    Stop: {},
    SubagentStop: {},
    PreCompact: {}
  };
  let Q = mI1(A);
  UgB().forEach(G => {
    let Y = B[G.event];
    if (Y) {
      let I = Q[G.event].matcherMetadata !== undefined ? G.matcher || "" : "";
      if (!Y[I]) {
        Y[I] = [];
      }
      Y[I].push(G);
    }
  });
  let Z = M_1();
  if (Z) {
    for (let [G, Y] of Object.entries(Z)) {
      let I = G;
      let W = B[I];
      if (!W) {
        continue;
      }
      for (let J of Y) {
        let X = J.matcher || "";
        if (!W[X]) {
          W[X] = [];
        }
        for (let F of J.hooks) {
          if (F.type === "callback") {
            W[X].push({
              event: I,
              config: {
                type: "command",
                command: "[Plugin Hook]"
              },
              matcher: J.matcher,
              source: "pluginHook"
            });
          }
        }
      }
    }
  }
  return B;
}