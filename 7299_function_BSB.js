function BSB({
  onClose: A,
  isConnectedToIde: B,
  isAutocheckpointingAvailable: Q
}) {
  let [Z, G] = pB();
  let [Y, I] = i11.useState(V0());
  let W = N2.useRef(V0());
  let J = g2();
  let [X, F] = i11.useState(J?.outputStyle || bW);
  let V = N2.useRef(X);
  let [K, H] = i11.useState(0);
  let z = I2();
  let [{
    mainLoopModel: D,
    todoFeatureEnabled: C,
    verbose: w
  }, L] = k9();
  let [N, T] = i11.useState({});
  let [M, P] = i11.useState(null);
  let _ = hN0();
  async function b(o) {
    J1("tengu_config_model_changed", {
      from_model: D,
      to_model: o
    });
    L(S => ({
      ...S,
      mainLoopModel: o
    }));
    T(S => {
      let a = wg(o);
      if ("model" in S) {
        let {
          model: W1,
          ...I1
        } = S;
        return {
          ...I1,
          model: a
        };
      }
      return {
        ...S,
        model: a
      };
    });
  }
  function j(o) {
    L(m => ({
      ...m,
      verbose: o
    }));
    T(m => {
      if ("verbose" in m) {
        let {
          verbose: S,
          ...a
        } = m;
        return a;
      }
      return {
        ...m,
        verbose: o
      };
    });
  }
  function l(o) {
    L(m => ({
      ...m,
      todoFeatureEnabled: o
    }));
    T(m => {
      if ("Todo List Enabled" in m) {
        let {
          "Todo List Enabled": S,
          ...a
        } = m;
        return a;
      }
      return {
        ...m,
        "Todo List Enabled": o
      };
    });
  }
  let u = [{
    id: "autoCompactEnabled",
    label: "Auto-compact",
    value: Y.autoCompactEnabled,
    type: "boolean",
    onChange(o) {
      let m = {
        ...V0(),
        autoCompactEnabled: o
      };
      PA(m);
      I(m);
      J1("tengu_auto_compact_setting_changed", {
        enabled: o
      });
    }
  }, {
    id: "todoFeatureEnabled",
    label: "Use todo list",
    value: C,
    type: "boolean",
    onChange: l
  }, ...(Q ? [{
    id: "autocheckpointingEnabled",
    label: "Auto-checkpointing",
    value: Y.autocheckpointingEnabled,
    type: "boolean",
    onChange(o) {
      let m = {
        ...V0(),
        autocheckpointingEnabled: o
      };
      PA(m);
      I(m);
      J1("tengu_autocheckpointing_setting_changed", {
        enabled: o
      });
      L(S => ({
        ...S,
        checkpointing: {
          ...S.checkpointing,
          autocheckpointEnabled: Q && o && !I9(process.env.CLAUDE_CODE_DISABLE_AUTOCHECKPOINTING)
        }
      }));
    }
  }] : []), {
    id: "verbose",
    label: "Verbose output",
    value: w,
    type: "boolean",
    onChange: j
  }, {
    id: "autoUpdates",
    label: "Auto-updates",
    value: Y.autoUpdates !== false,
    type: "boolean",
    onChange(o) {
      let m = {
        ...V0(),
        autoUpdates: o
      };
      PA(m);
      I(m);
    }
  }, {
    id: "theme",
    label: "Theme",
    value: Z,
    type: "managedEnum",
    onChange: G
  }, {
    id: "notifChannel",
    label: "Notifications",
    value: Y.preferredNotifChannel,
    options: ["auto", "iterm2", "terminal_bell", "iterm2_with_bell", "kitty", "ghostty", "notifications_disabled"],
    type: "enum",
    onChange(o) {
      let m = {
        ...V0(),
        preferredNotifChannel: o
      };
      PA(m);
      I(m);
    }
  }, {
    id: "outputStyle",
    label: "Output style",
    value: X,
    type: "managedEnum",
    onChange: () => {}
  }, {
    id: "editorMode",
    label: "Editor mode",
    value: Y.editorMode === "emacs" ? "normal" : Y.editorMode || "normal",
    options: ["normal", "vim"],
    type: "enum",
    onChange(o) {
      let m = {
        ...V0(),
        editorMode: o
      };
      PA(m);
      I(m);
      J1("tengu_editor_mode_changed", {
        mode: o,
        source: "config_panel"
      });
    }
  }, {
    id: "model",
    label: "Model",
    value: D === null ? "Default (recommended)" : D,
    type: "managedEnum",
    onChange: b
  }, ...(B ? [{
    id: "diffTool",
    label: "Diff tool",
    value: Y.diffTool ?? "auto",
    options: ["terminal", "auto"],
    type: "enum",
    onChange(o) {
      let m = {
        ...V0(),
        diffTool: o
      };
      PA(m);
      I(m);
      J1("tengu_diff_tool_changed", {
        tool: o,
        source: "config_panel"
      });
    }
  }] : []), ...(!sI() ? [{
    id: "autoConnectIde",
    label: "Auto-connect to IDE (external terminal)",
    value: Y.autoConnectIde ?? false,
    type: "boolean",
    onChange(o) {
      let m = {
        ...V0(),
        autoConnectIde: o
      };
      PA(m);
      I(m);
      J1("tengu_auto_connect_ide_changed", {
        enabled: o,
        source: "config_panel"
      });
    }
  }] : []), ...(sI() ? [{
    id: "autoInstallIdeExtension",
    label: "Auto-install IDE extension",
    value: Y.autoInstallIdeExtension ?? true,
    type: "boolean",
    onChange(o) {
      let m = {
        ...V0(),
        autoInstallIdeExtension: o
      };
      PA(m);
      I(m);
      J1("tengu_auto_install_ide_extension_changed", {
        enabled: o,
        source: "config_panel"
      });
    }
  }] : []), ...(_ ? [{
    id: "showExternalIncludesDialog",
    label: "External CLAUDE.md includes",
    value: (() => {
      if (D9().hasClaudeMdExternalIncludesApproved) {
        return "true";
      } else {
        return "false";
      }
    })(),
    type: "managedEnum",
    onChange() {}
  }] : []), ...(process.env.ANTHROPIC_API_KEY ? [{
    id: "apiKey",
    label: `Use custom API key: ${o1.bold(mz(process.env.ANTHROPIC_API_KEY))}`,
    value: Boolean(process.env.ANTHROPIC_API_KEY && Y.customApiKeyResponses?.approved?.includes(mz(process.env.ANTHROPIC_API_KEY))),
    type: "boolean",
    onChange(o) {
      let m = {
        ...V0()
      };
      if (!m.customApiKeyResponses) {
        m.customApiKeyResponses = {
          approved: [],
          rejected: []
        };
      }
      if (!m.customApiKeyResponses.approved) {
        m.customApiKeyResponses.approved = [];
      }
      if (!m.customApiKeyResponses.rejected) {
        m.customApiKeyResponses.rejected = [];
      }
      if (process.env.ANTHROPIC_API_KEY) {
        let S = mz(process.env.ANTHROPIC_API_KEY);
        if (o) {
          m.customApiKeyResponses.approved = [...m.customApiKeyResponses.approved.filter(a => a !== S), S];
          m.customApiKeyResponses.rejected = m.customApiKeyResponses.rejected.filter(a => a !== S);
        } else {
          m.customApiKeyResponses.approved = m.customApiKeyResponses.approved.filter(a => a !== S);
          m.customApiKeyResponses.rejected = [...m.customApiKeyResponses.rejected.filter(a => a !== S), S];
        }
      }
      PA(m);
      I(m);
    }
  }] : []), ...[]];
  s0((o, m) => {
    if (m.escape) {
      if (M !== null) {
        P(null);
        return;
      }
      let a = Object.entries(N).map(([P1, n1]) => {
        J1("tengu_config_changed", {
          key: P1,
          value: n1
        });
        return `Set ${P1} to ${o1.bold(n1)}`;
      });
      let W1 = Boolean(process.env.ANTHROPIC_API_KEY && W.current.customApiKeyResponses?.approved?.includes(mz(process.env.ANTHROPIC_API_KEY)));
      let I1 = Boolean(process.env.ANTHROPIC_API_KEY && Y.customApiKeyResponses?.approved?.includes(mz(process.env.ANTHROPIC_API_KEY)));
      if (W1 !== I1) {
        a.push(`${I1 ? "Enabled" : "Disabled"} custom API key`);
        J1("tengu_config_changed", {
          key: "env.ANTHROPIC_API_KEY",
          value: I1
        });
      }
      if (Y.theme !== W.current.theme) {
        a.push(`Set theme to ${o1.bold(Y.theme)}`);
      }
      if (Y.preferredNotifChannel !== W.current.preferredNotifChannel) {
        a.push(`Set notifications to ${o1.bold(Y.preferredNotifChannel)}`);
      }
      if (X !== V.current) {
        a.push(`Set output style to ${o1.bold(X)}`);
      }
      if (Y.editorMode !== W.current.editorMode) {
        a.push(`Set editor mode to ${o1.bold(Y.editorMode || "emacs")}`);
      }
      if (Y.diffTool !== W.current.diffTool) {
        a.push(`Set diff tool to ${o1.bold(Y.diffTool)}`);
      }
      if (Y.autoConnectIde !== W.current.autoConnectIde) {
        a.push(`${Y.autoConnectIde ? "Enabled" : "Disabled"} auto-connect to IDE`);
      }
      if (Y.autoInstallIdeExtension !== W.current.autoInstallIdeExtension) {
        a.push(`${Y.autoInstallIdeExtension ? "Enabled" : "Disabled"} auto-install IDE extension`);
      }
      if (Y.autoCompactEnabled !== W.current.autoCompactEnabled) {
        a.push(`${Y.autoCompactEnabled ? "Enabled" : "Disabled"} auto-compact`);
      }
      if (a.length > 0) {
        A(a.join(`
`));
      } else {
        A();
      }
      return;
    }
    if (M !== null) {
      return;
    }
    function S() {
      let a = u[K];
      if (!a || !a.onChange) {
        return;
      }
      if (a.type === "boolean") {
        a.onChange(!a.value);
        return;
      }
      if (a.id === "theme" && m.return) {
        P("theme");
        return;
      }
      if (a.id === "model" && m.return) {
        P("model");
        return;
      }
      if (a.id === "showExternalIncludesDialog" && m.return) {
        P("externalIncludes");
        return;
      }
      if (a.id === "outputStyle" && m.return) {
        P("outputStyle");
        return;
      }
      if (a.type === "enum") {
        let I1 = (a.options.indexOf(a.value) + 1) % a.options.length;
        a.onChange(a.options[I1]);
        return;
      }
    }
    if (m.tab || m.return || o === " ") {
      S();
      return;
    }
    if (m.upArrow) {
      H(a => Math.max(0, a - 1));
    }
    if (m.downArrow) {
      H(a => Math.min(u.length - 1, a + 1));
    }
  });
  return N2.createElement(N2.Fragment, null, M === "theme" ? N2.createElement(Eb1, {
    initialTheme: Z,
    onThemeSelect: o => {
      G(o);
      P(null);
    },
    skipExitHandling: true
  }) : M === "model" ? N2.createElement($b1, {
    initial: D,
    onSelect: o => {
      b(o);
      P(null);
    }
  }) : M === "externalIncludes" ? N2.createElement(wb1, {
    onDone: () => {
      P(null);
    }
  }) : M === "outputStyle" ? N2.createElement(qb1, {
    initialStyle: X,
    onComplete: o => {
      F(o ?? bW);
      P(null);
      y4("localSettings", {
        outputStyle: o
      });
      J1("tengu_output_style_changed", {
        style: o ?? bW,
        source: "config_panel",
        settings_source: "localSettings"
      });
    },
    onCancel: () => P(null)
  }) : N2.createElement(N2.Fragment, null, N2.createElement(k, {
    flexDirection: "column",
    borderStyle: "round",
    borderColor: "secondaryBorder",
    paddingX: 1,
    marginTop: 1
  }, N2.createElement(k, {
    flexDirection: "column",
    minHeight: 2,
    marginBottom: 1
  }, N2.createElement(O, {
    bold: true
  }, "Settings"), N2.createElement(O, {
    dimColor: true
  }, "Configure Claude Code preferences")), u.map((o, m) => {
    let S = m === K;
    return N2.createElement(k, {
      key: o.id,
      height: 2,
      minHeight: 2
    }, N2.createElement(k, {
      width: 44
    }, N2.createElement(O, {
      color: S ? "suggestion" : undefined
    }, S ? AA.pointer : " ", " ", o.label)), N2.createElement(k, null, o.type === "boolean" ? N2.createElement(O, {
      color: S ? "suggestion" : undefined
    }, o.value.toString()) : o.id === "theme" ? N2.createElement(O, {
      color: S ? "suggestion" : undefined
    }, (() => {
      return {
        dark: "Dark mode",
        light: "Light mode",
        "dark-daltonized": "Dark mode (colorblind-friendly)",
        "light-daltonized": "Light mode (colorblind-friendly)",
        "dark-ansi": "Dark mode (ANSI colors only)",
        "light-ansi": "Light mode (ANSI colors only)"
      }[o.value.toString()] || o.value.toString();
    })()) : o.id === "notifChannel" ? N2.createElement(O, {
      color: S ? "suggestion" : undefined
    }, (() => {
      switch (o.value.toString()) {
        case "auto":
          return "Auto";
        case "iterm2":
          return N2.createElement(N2.Fragment, null, "iTerm2 ", N2.createElement(O, {
            dimColor: true
          }, "(OSC 9)"));
        case "terminal_bell":
          return N2.createElement(N2.Fragment, null, "Terminal Bell ", N2.createElement(O, {
            dimColor: true
          }, "(\\a)"));
        case "kitty":
          return N2.createElement(N2.Fragment, null, "Kitty ", N2.createElement(O, {
            dimColor: true
          }, "(OSC 99)"));
        case "ghostty":
          return N2.createElement(N2.Fragment, null, "Ghostty ", N2.createElement(O, {
            dimColor: true
          }, "(OSC 777)"));
        case "iterm2_with_bell":
          return "iTerm2 w/ Bell";
        case "notifications_disabled":
          return "Disabled";
        default:
          return o.value.toString();
      }
    })()) : N2.createElement(O, {
      color: S ? "suggestion" : undefined
    }, o.value.toString())));
  })), N2.createElement(k, {
    marginLeft: 3
  }, N2.createElement(O, {
    dimColor: true
  }, z.pending ? N2.createElement(N2.Fragment, null, "Press ", z.keyName, " again to exit") : N2.createElement(N2.Fragment, null, "↑/↓ to select · Enter/Tab/Space to change · Esc to close")))));
}