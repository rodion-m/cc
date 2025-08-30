function fg1({
  onComplete: A,
  errorsToIgnore: B = new Set()
}) {
  let [Q, Z] = NI.useState(null);
  let [G, Y] = NI.useState(false);
  let I = NI.useCallback(async () => {
    let K = await $P0();
    let H = new Set(Array.from(K).filter(z => !B.has(z)));
    if (H.size === 0) {
      A();
      return;
    }
    if (H.has("needsLogin")) {
      Z("needsLogin");
    } else if (H.has("needsGitStash")) {
      Z("needsGitStash");
    }
  }, [A, B]);
  NI.useEffect(() => {
    I();
  }, [I]);
  let W = NI.useCallback(() => {
    C5(0);
  }, []);
  let J = NI.useCallback(() => {
    Y(false);
    I();
  }, [I]);
  let X = NI.useCallback(() => {
    Y(true);
  }, [Y]);
  let F = NI.useCallback(K => {
    if (K === "login") {
      X();
    } else {
      W();
    }
  }, [X, W]);
  let V = NI.useCallback(() => {
    I();
  }, [I]);
  if (!Q) {
    return null;
  }
  switch (Q) {
    case "needsGitStash":
      return NI.default.createElement(VpB, {
        onStashAndContinue: V,
        onCancel: W
      });
    case "needsLogin":
      {
        if (G) {
          return NI.default.createElement(vv, {
            onDone: J,
            mode: "login",
            forceLoginMethod: "claudeai"
          });
        }
        return NI.default.createElement($v, {
          title: "Log in to Claude",
          onCancel: W
        }, NI.default.createElement(k, {
          flexDirection: "column"
        }, NI.default.createElement(O, {
          dimColor: true
        }, "Teleport requires a Claude.ai account."), NI.default.createElement(O, {
          dimColor: true
        }, "Your Claude Pro/Max subscription will be used by Claude Code.")), NI.default.createElement(SA, {
          options: [{
            label: "Login with Claude account",
            value: "login"
          }, {
            label: "Exit",
            value: "exit"
          }],
          onChange: F,
          onCancel: W
        }));
      }
  }
}