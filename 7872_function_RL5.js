function RL5(A) {
  let B = {
    PreToolUse: [],
    PostToolUse: [],
    Notification: [],
    UserPromptSubmit: [],
    SessionStart: [],
    SessionEnd: [],
    Stop: [],
    SubagentStop: [],
    PreCompact: []
  };
  if (!A.hooksConfig) {
    return B;
  }
  for (let [Q, Z] of Object.entries(A.hooksConfig)) {
    let G = Q;
    if (!B[G]) {
      continue;
    }
    for (let Y of Z) {
      let I = [];
      for (let W of Y.hooks) {
        if (W.type === "command") {
          I.push(OL5(W.command, A.path));
        }
      }
      if (I.length > 0) {
        B[G].push({
          matcher: Y.matcher,
          hooks: I
        });
      }
    }
  }
  return B;
}