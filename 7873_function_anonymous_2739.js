async () => {
  let {
    enabled: A
  } = await YS();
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
  for (let Z of A) {
    if (!Z.hooksConfig) {
      continue;
    }
    x1(`Loading hooks from plugin: ${Z.name}`);
    let G = RL5(Z);
    for (let Y of Object.keys(G)) {
      B[Y].push(...G[Y]);
    }
  }
  L_1(B);
  let Q = Object.values(B).reduce((Z, G) => Z + G.reduce((Y, I) => Y + I.hooks.length, 0), 0);
  x1(`Registered ${Q} hooks from ${A.length} plugins`);
}