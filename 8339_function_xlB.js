function xlB({
  onDone: A,
  commands: B
}) {
  let {
    servers: Q
  } = sG("project");
  let Z = Object.keys(Q).length > 0;
  let G = ylB();
  let Y = G.length > 0;
  let I = klB();
  let W = [...new Set([...G, ...I])];
  let J = B?.filter(T => T.type === "prompt" && T.source === "projectSettings" && T.allowedTools?.some(M => M === I7 || M.startsWith(I7 + "("))) ?? [];
  let X = J.length > 0;
  let F = J.map(T => T.name);
  let V = I.length > 0 || X;
  let K = ON2(Y || V);
  let z = [{
    name: "MCP servers",
    shouldShowWarning: () => Z,
    onChange: () => {
      let T = {
        enabledMcpjsonServers: Object.keys(Q),
        enableAllProjectMcpServers: true
      };
      y4("localSettings", T);
    }
  }, {
    name: "hooks",
    shouldShowWarning: () => Y
  }, {
    name: "bash commands",
    shouldShowWarning: () => V
  }].filter(T => T.shouldShowWarning());
  let D = new Set(z.map(T => T.name));
  let C = Object.keys(Q);
  function w() {
    let T = ["files"];
    if (D.has("MCP servers")) {
      T.push("MCP servers");
    }
    if (D.has("hooks")) {
      T.push("hooks");
    }
    if (D.has("bash commands")) {
      T.push("bash commands");
    }
    return _g1(T);
  }
  M5.default.useEffect(() => {
    let T = _lB() === BA();
    J1("tengu_trust_dialog_shown", {
      isHomeDir: T,
      hasMcpServers: Z,
      hasHooks: Y,
      hasBashExecution: V
    });
  }, [Z, Y, V]);
  function L(T) {
    let M = D9();
    if (T === "exit") {
      C5(1);
      return;
    }
    let P = _lB() === BA();
    J1("tengu_trust_dialog_accept", {
      isHomeDir: P,
      hasMcpServers: Z,
      hasHooks: Y,
      hasBashExecution: V,
      enableMcp: true
    });
    if (!P) {
      u8({
        ...M,
        hasTrustDialogAccepted: true
      });
    }
    z.forEach(_ => {
      if (_.onChange !== undefined) {
        _.onChange();
      }
    });
    A();
  }
  let N = I2();
  s0((T, M) => {
    if (M.escape) {
      C5(0);
      return;
    }
  });
  if (K) {
    setTimeout(A);
    return null;
  }
  return M5.default.createElement(M5.default.Fragment, null, M5.default.createElement(k, {
    flexDirection: "column",
    gap: 1,
    padding: 1,
    borderStyle: "round",
    borderColor: "warning"
  }, M5.default.createElement(O, {
    bold: true,
    color: "warning"
  }, "Do you trust the files in this folder?"), M5.default.createElement(O, {
    bold: true
  }, M1().cwd()), M5.default.createElement(k, {
    flexDirection: "column",
    gap: 1
  }, M5.default.createElement(O, null, "Claude Code may read, write, or execute files contained in this directory. This can pose security risks, so only use", " ", w(), " from trusted sources."), (Z || Y || V) && M5.default.createElement(k, {
    flexDirection: "column",
    gap: 1
  }, M5.default.createElement(O, {
    dimColor: true
  }, "Execution allowed by:"), Z && M5.default.createElement(k, {
    paddingLeft: 2
  }, M5.default.createElement(O, null, M5.default.createElement(O, {
    dimColor: true
  }, "• "), M5.default.createElement(O, {
    bold: true
  }, ".mcp.json"), C.length > 0 && M5.default.createElement(O, {
    dimColor: true
  }, " ", "(", _g1(C, 3), ")"))), W.length > 0 && M5.default.createElement(k, {
    paddingLeft: 2
  }, M5.default.createElement(O, null, M5.default.createElement(O, {
    dimColor: true
  }, "• "), M5.default.createElement(O, {
    bold: true
  }, W.join(", ")))), X && M5.default.createElement(k, {
    paddingLeft: 2
  }, M5.default.createElement(O, null, M5.default.createElement(O, {
    dimColor: true
  }, "• "), M5.default.createElement(O, {
    bold: true
  }, ".claude/commands"), M5.default.createElement(O, {
    dimColor: true
  }, " ", "(", _g1(F, 3), ")")))), M5.default.createElement(O, {
    dimColor: true
  }, "Learn more (", " ", M5.default.createElement(D5, {
    url: "https://docs.anthropic.com/s/claude-code-security"
  }, "https://docs.anthropic.com/s/claude-code-security"), " ", ")")), M5.default.createElement(SA, {
    options: [{
      label: "Yes, proceed",
      value: "enable_all"
    }, {
      label: "No, exit",
      value: "exit"
    }],
    onChange: T => L(T),
    onCancel: () => L("exit")
  })), M5.default.createElement(k, {
    marginLeft: 3
  }, M5.default.createElement(O, {
    dimColor: true
  }, N.pending ? M5.default.createElement(M5.default.Fragment, null, "Press ", N.keyName, " again to exit") : M5.default.createElement(M5.default.Fragment, null, "Enter to confirm · Esc to exit"))));
}