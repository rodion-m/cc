() => {
    let {
      source: A
    } = ZV(false);
    let B = tT();
    return R2.createElement(k, {
      flexDirection: "column",
      marginTop: 1
    }, R2.createElement(k, {
      flexDirection: "row"
    }, R2.createElement(O, {
      color: "warning"
    }, AA.warning), R2.createElement(O, {
      color: "warning"
    }, "Auth conflict: Both a token (", B.source, ") and an API key (", A, ") are set. This may lead to unexpected behavior.")), R2.createElement(k, {
      flexDirection: "column",
      marginLeft: 3
    }, R2.createElement(O, {
      color: "warning"
    }, "• Trying to use", " ", B.source === "claude.ai" ? "claude.ai" : B.source, "?", " ", A === "ANTHROPIC_API_KEY" ? "Unset the ANTHROPIC_API_KEY environment variable, or claude /logout then say \"No\" to the API key approval before login." : A === "apiKeyHelper" ? "Unset the apiKeyHelper setting." : "claude /logout"), R2.createElement(O, {
      color: "warning"
    }, "• Trying to use ", A, "?", " ", B.source === "claude.ai" ? "claude /logout to sign out of claude.ai." : `Unset the ${B.source} environment variable.`)));
  }