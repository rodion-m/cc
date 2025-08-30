async function yS5() {
  OS5();
  let A = new wlB();
  A.name("claude").description("Claude Code - starts an interactive session by default, use -p/--print for non-interactive output").argument("[prompt]", "Your prompt", String).helpOption("-h, --help", "Display help for command").option("-d, --debug [filter]", "Enable debug mode with optional category filtering (e.g., \"api,hooks\" or \"!statsig,!file\")", Z => {
    return true;
  }).addOption(new kE("-d2e, --debug-to-stderr", "Enable debug mode (to stderr)").argParser(Boolean).hideHelp()).option("--verbose", "Override verbose mode setting from config", () => true).option("-p, --print", "Print response and exit (useful for pipes). Note: The workspace trust dialog is skipped when Claude is run with the -p mode. Only use this flag in directories you trust.", () => true).addOption(new kE("--output-format <format>", "Output format (only works with --print): \"text\" (default), \"json\" (single result), or \"stream-json\" (realtime streaming)").choices(["text", "json", "stream-json"])).addOption(new kE("--input-format <format>", "Input format (only works with --print): \"text\" (default), or \"stream-json\" (realtime streaming input)").choices(["text", "stream-json"])).option("--mcp-debug", "[DEPRECATED. Use --debug instead] Enable MCP debug mode (shows MCP server errors)", () => true).option("--dangerously-skip-permissions", "Bypass all permission checks. Recommended only for sandboxes with no internet access.", () => true).addOption(new kE("--max-turns <turns>", "Maximum number of agentic turns in non-interactive mode. This will early exit the conversation after the specified number of turns. (only works with --print)").argParser(Number).hideHelp()).option("--replay-user-messages", "Re-emit user messages from stdin back on stdout for acknowledgment (only works with --input-format=stream-json and --output-format=stream-json)", () => true).option("--allowedTools, --allowed-tools <tools...>", "Comma or space-separated list of tool names to allow (e.g. \"Bash(git:*) Edit\")").option("--disallowedTools, --disallowed-tools <tools...>", "Comma or space-separated list of tool names to deny (e.g. \"Bash(git:*) Edit\")").option("--mcp-config <configs...>", "Load MCP servers from JSON files or strings (space-separated)").addOption(new kE("--permission-prompt-tool <tool>", "MCP tool to use for permission prompts (only works with --print)").argParser(String).hideHelp()).addOption(new kE("--system-prompt <prompt>", "System prompt to use for the session  (only works with --print)").argParser(String).hideHelp()).addOption(new kE("--system-prompt-file <file>", "Read system prompt from a file (only works with --print)").argParser(String).hideHelp()).addOption(new kE("--append-system-prompt <prompt>", "Append a system prompt to the default system prompt").argParser(String)).addOption(new kE("--permission-mode <mode>", "Permission mode to use for the session").argParser(String).choices(gQ1)).option("-c, --continue", "Continue the most recent conversation", () => true).option("-r, --resume [sessionId]", "Resume a conversation - provide a session ID or interactively select a conversation to resume", Z => Z || true).option("--model <model>", "Model for the current session. Provide an alias for the latest model (e.g. 'sonnet' or 'opus') or a model's full name (e.g. 'claude-sonnet-4-20250514').").option("--fallback-model <model>", "Enable automatic fallback to specified model when default model is overloaded (only works with --print)").option("--settings <file-or-json>", "Path to a settings JSON file or a JSON string to load additional settings from").option("--add-dir <directories...>", "Additional directories to allow tool access to").option("--ide", "Automatically connect to IDE on startup if exactly one valid IDE is available", () => true).option("--strict-mcp-config", "Only use MCP servers from --mcp-config, ignoring all other MCP configurations", () => true).option("--session-id <uuid>", "Use a specific session ID for the conversation (must be a valid UUID)").action(async (Z, G) => {
    if (Z === "code") {
      J1("tengu_code_prompt_ignored", {});
      console.warn(o1.yellow("Tip: You can launch Claude Code with just `claude`"));
      Z = undefined;
    }
    if (Z && typeof Z === "string" && !/\s/.test(Z) && Z.length > 0) {
      J1("tengu_single_word_prompt", {
        length: Z.length
      });
    }
    let {
      debug: Y = false,
      debugToStderr: I = false,
      dangerouslySkipPermissions: W,
      allowedTools: J = [],
      disallowedTools: X = [],
      mcpConfig: F = [],
      permissionMode: V,
      addDir: K = [],
      fallbackModel: H,
      ide: z = false,
      sessionId: D
    } = G;
    let C = G.outputFormat;
    let w = G.inputFormat;
    let L = G.verbose;
    let N = G.print;
    let T = G.strictMcpConfig || false;
    let M = false;
    let P = undefined;
    let _ = undefined;
    if (P) {
      if (!w) {
        w = "stream-json";
      }
      if (!C) {
        C = "stream-json";
      }
      if (!G.verbose) {
        L = true;
      }
      if (!G.print) {
        N = true;
      }
    }
    let b = G.teleport ?? null;
    let j = G.remote ?? null;
    if (D) {
      if (G.continue || G.resume) {
        process.stderr.write(o1.red(`Error: --session-id cannot be used with --continue or --resume.
`));
        process.exit(1);
      }
      let N1 = pF(D);
      if (!N1) {
        process.stderr.write(o1.red(`Error: Invalid session ID. Must be a valid UUID.
`));
        process.exit(1);
      }
      if (zVA(N1)) {
        process.stderr.write(o1.red(`Error: Session ID ${N1} is already in use.
`));
        process.exit(1);
      }
    }
    let l = GC();
    if (H && G.model && H === G.model) {
      process.stderr.write(o1.red(`Error: Fallback model cannot be the same as the main model. Please specify a different model for --fallback-model.
`));
      process.exit(1);
    }
    let u = G.systemPrompt;
    if (G.systemPromptFile) {
      if (G.systemPrompt) {
        process.stderr.write(o1.red(`Error: Cannot use both --system-prompt and --system-prompt-file. Please use only one.
`));
        process.exit(1);
      }
      try {
        let N1 = PpB(G.systemPromptFile);
        if (!OP0(N1)) {
          process.stderr.write(o1.red(`Error: System prompt file not found: ${N1}
`));
          process.exit(1);
        }
        u = ES5(N1, "utf8");
      } catch (N1) {
        process.stderr.write(o1.red(`Error reading system prompt file: ${N1 instanceof Error ? N1.message : String(N1)}
`));
        process.exit(1);
      }
    }
    let o = tj2({
      permissionModeCli: V,
      dangerouslySkipPermissions: W
    });
    let m = undefined;
    if (F && F.length > 0) {
      let N1 = F.map(l1 => l1.trim()).filter(l1 => l1.length > 0);
      let y1 = {};
      let s1 = [];
      for (let l1 of N1) {
        let B0 = null;
        let $0 = [];
        let C1 = S3(l1);
        if (C1) {
          let r1 = rQ1({
            configObject: C1,
            filePath: "command line",
            expandVars: true,
            scope: "dynamic"
          });
          if (r1.config) {
            B0 = r1.config.mcpServers;
          } else {
            $0 = r1.errors;
          }
        } else {
          let r1 = PpB(l1);
          let f0 = Wo1({
            filePath: r1,
            expandVars: true,
            scope: "dynamic"
          });
          if (f0.config) {
            B0 = f0.config.mcpServers;
          } else {
            $0 = f0.errors;
          }
        }
        if ($0.length > 0) {
          s1.push(...$0);
        } else if (B0) {
          y1 = {
            ...y1,
            ...B0
          };
        }
      }
      if (s1.length > 0) {
        let l1 = s1.map(B0 => `${B0.path ? B0.path + ": " : ""}${B0.message}`).join(`
`);
        throw new Error(`Invalid MCP configuration:
${l1}`);
      }
      if (Object.keys(y1).length > 0) {
        m = Sj(y1, l1 => ({
          ...l1,
          scope: "dynamic"
        }));
      }
    }
    let S = {
      type: "unrestricted"
    };
    let {
      toolPermissionContext: a,
      warnings: W1
    } = ej2({
      allowedToolsCli: J,
      disallowedToolsCli: X,
      networkSandboxConfig: S,
      permissionMode: o,
      addDirs: K
    });
    W1.forEach(N1 => {
      console.error(N1);
    });
    P9B();
    let I1 = T ? {} : qN();
    let P1 = {
      ...m,
      ...I1
    };
    let n1 = {};
    let Y0 = {};
    for (let [N1, y1] of Object.entries(P1)) {
      if (y1.type === "sdk") {
        n1[N1] = y1;
      } else {
        Y0[N1] = y1;
      }
    }
    ZC0(Y0);
    if (w && w !== "text" && w !== "stream-json") {
      console.error(`Error: Invalid input format "${w}".`);
      process.exit(1);
    }
    if (w === "stream-json" && C !== "stream-json") {
      console.error("Error: --input-format=stream-json requires output-format=stream-json.");
      process.exit(1);
    }
    if (P) {
      if (w !== "stream-json" || C !== "stream-json") {
        console.error("Error: --sdk-url requires both --input-format=stream-json and --output-format=stream-json.");
        process.exit(1);
      }
    }
    if (G.replayUserMessages) {
      if (w !== "stream-json" || C !== "stream-json") {
        console.error("Error: --replay-user-messages requires both --input-format=stream-json and --output-format=stream-json.");
        process.exit(1);
      }
    }
    let R0 = await jS5(Z || "", w ?? "text");
    let q0 = Gq(a, V0().todoFeatureEnabled);
    await Gb(Zb(), o, N ?? false, M, D ? pF(D) : undefined);
    let [H1, {
      clients: m1 = [],
      tools: k1 = [],
      commands: I0 = []
    }, F0] = await Promise.all([GA1(), R0 || l ? await ZC0(Y0) : {
      clients: [],
      tools: [],
      commands: []
    }, FE()]);
    if (!l) {
      let N1 = await NS5(o, H1);
      if (N1 && Z?.trim().toLowerCase() === "/login") {
        Z = "";
      }
      if (!N1) {
        Z_1();
      }
    }
    J1("tengu_init", {
      entrypoint: "claude",
      hasInitialPrompt: Boolean(Z),
      hasStdin: Boolean(R0),
      verbose: L,
      debug: Y,
      debugToStderr: I,
      print: N,
      outputFormat: C,
      inputFormat: w,
      numAllowedTools: J.length,
      numDisallowedTools: X.length,
      mcpClientCount: Object.keys(qN()).length,
      worktree: M,
      skipWebFetchPreflight: g2().skipWebFetchPreflight,
      ...(process.env.GITHUB_ACTION_INPUTS && {
        githubActionInputs: process.env.GITHUB_ACTION_INPUTS
      })
    });
    Ib1(null, "initialization");
    if (l) {
      if (C === "stream-json" || C === "json") {
        g6A(true);
      }
      NpB(R0, a, m1, H1, I0, q0, k1, n1, {
        continue: G.continue,
        resume: G.resume,
        verbose: L,
        outputFormat: C,
        permissionPromptToolName: G.permissionPromptTool,
        allowedTools: J,
        maxTurns: G.maxTurns,
        systemPrompt: u,
        appendSystemPrompt: G.appendSystemPrompt,
        userSpecifiedModel: G.model,
        fallbackModel: H,
        teleport: b,
        sdkUrl: P,
        replayUserMessages: G.replayUserMessages
      });
      return;
    }
    let H0 = SS5(false);
    J1("tengu_startup_manual_model_config", {
      cli_flag: G.model,
      env_var: process.env.ANTHROPIC_MODEL,
      settings_file: (g2() || {}).model
    });
    if (V0().hasOpusPlanDefault === undefined) {
      PA({
        ...V0(),
        hasOpusPlanDefault: $G("userSettings")?.model === "opusplan"
      });
    }
    let A1 = G.model || process.env.ANTHROPIC_MODEL || (g2() || {}).model;
    if (o2() && !OG() && A1 !== undefined && A1.includes("opus")) {
      console.error(o1.yellow("Claude Pro users are not currently able to use Opus in Claude Code. The current model is now Sonnet."));
    }
    let G1 = G.model;
    _B1(G1);
    Jt0(Rs() || null);
    let F1 = i2();
    let h1 = {
      verbose: L ?? false,
      mainLoopModel: PK1(),
      todoFeatureEnabled: V0().todoFeatureEnabled,
      showExpandedTodos: false,
      toolPermissionContext: a,
      maxRateLimitFallbackActive: false,
      checkpointing: {
        status: "uninitialized",
        checkpoints: {},
        shadowRepoPath: undefined,
        saveError: undefined,
        saving: false,
        autocheckpointEnabled: false
      },
      mcp: {
        clients: [],
        tools: [],
        commands: [],
        resources: {}
      },
      plugins: {
        enabled: [],
        disabled: [],
        commands: [],
        agents: []
      },
      statusLineText: undefined,
      todos: {
        [F1]: ZS(F1)
      }
    };
    Ob1(a);
    LS5();
    if (G.continue) {
      try {
        J1("tengu_continue", {});
        let N1 = await Qb(undefined, k1);
        if (!N1) {
          console.error("No conversation found to continue");
          process.exit(1);
        }
        K5(L7.default.createElement(h7, {
          initialState: h1,
          onChangeAppState: pd
        }, L7.default.createElement(CA1, {
          debug: Y || I,
          initialPrompt: R0,
          commands: [...H1, ...I0],
          initialTools: k1,
          initialMessages: N1.messages,
          initialCheckpoints: N1.log.checkpoints,
          mcpClients: m1,
          dynamicMcpConfig: m,
          autoConnectIdeFlag: z,
          strictMcpConfig: T,
          appendSystemPrompt: G.appendSystemPrompt,
          agentDefinitions: F0
        })), H0);
      } catch (N1) {
        w1(N1 instanceof Error ? N1 : new Error(String(N1)));
        process.exit(1);
      }
    } else if (G.resume || b || j) {
      let N1 = null;
      let y1 = undefined;
      let s1 = pF(G.resume);
      if (j) {
        J1("tengu_remote_create_session", {
          description_length: String(j.length)
        });
        let l1 = await $pB(j);
        if (!l1) {
          J1("tengu_remote_create_session_error", {
            error: "unable_to_create_session"
          });
          process.stderr.write(o1.red(`Error: Unable to create remote session
`));
          await t9(1);
          process.exit(1);
        }
        J1("tengu_remote_create_session_success", {
          session_id: l1.id
        });
        process.stdout.write(`Created remote session: ${l1.title}
`);
        process.stdout.write(`View: https://claude.ai/code/${l1.id}
`);
        process.stdout.write(`Resume with: claude --teleport ${l1.id}
`);
        await t9(0);
        process.exit(0);
      } else if (b) {
        if (b === true || b === "") {
          J1("tengu_teleport_interactive_mode", {});
          let l1 = await wpB();
          if (!l1) {
            await t9(0);
            process.exit(0);
          }
          N1 = l1.messages;
        } else if (typeof b === "string") {
          J1("tengu_teleport_resume_session", {
            mode: "direct"
          });
          N1 = (await EpB(b, async B0 => {
            if (B0 instanceof nY) {
              process.stderr.write(B0.formattedMessage);
            } else {
              process.stderr.write(`Error: ${B0.message}
`);
            }
            await t9(1);
          })).messages;
        }
      }
      if (s1) {
        let l1 = s1;
        try {
          let B0 = await Qb(l1, k1);
          if (!B0) {
            console.error(`No conversation found with session ID: ${l1}`);
            process.exit(1);
          }
          N1 = B0.messages;
          y1 = B0.log.checkpoints;
        } catch (B0) {
          w1(B0 instanceof Error ? B0 : new Error(String(B0)));
          console.error(`Failed to resume session ${l1}`);
          process.exit(1);
        }
      }
      if (Array.isArray(N1)) {
        K5(L7.default.createElement(h7, {
          initialState: h1,
          onChangeAppState: pd
        }, L7.default.createElement(CA1, {
          debug: Y || I,
          initialPrompt: R0,
          commands: [...H1, ...I0],
          initialTools: k1,
          initialMessages: N1,
          initialCheckpoints: y1,
          mcpClients: m1,
          dynamicMcpConfig: m,
          autoConnectIdeFlag: z,
          strictMcpConfig: T,
          appendSystemPrompt: G.appendSystemPrompt,
          agentDefinitions: F0
        })), H0);
      } else {
        let l1 = {};
        let B0 = await zo();
        if (!B0.length) {
          console.error("No conversations found to resume");
          process.exit(1);
        }
        let {
          unmount: $0
        } = K5(L7.default.createElement(vlB, {
          commands: [...H1, ...I0],
          context: l1,
          debug: Y || I,
          logs: B0,
          initialTools: k1,
          mcpClients: m1,
          dynamicMcpConfig: m,
          appState: h1,
          agentDefinitions: F0,
          onChangeAppState: pd,
          strictMcpConfig: T,
          appendSystemPrompt: G.appendSystemPrompt
        }), H0);
        l1.unmount = $0;
      }
    } else {
      let N1 = await VE("startup");
      K5(L7.default.createElement(h7, {
        initialState: h1,
        onChangeAppState: pd
      }, L7.default.createElement(CA1, {
        debug: Y || I,
        commands: [...H1, ...I0],
        initialPrompt: R0,
        initialTools: k1,
        initialMessages: N1,
        mcpClients: m1,
        dynamicMcpConfig: m,
        autoConnectIdeFlag: z,
        strictMcpConfig: T,
        appendSystemPrompt: G.appendSystemPrompt,
        agentDefinitions: F0
      })), H0);
    }
  }).version(`${{
    ISSUES_EXPLAINER: "report the issue at https://github.com/anthropics/claude-code/issues",
    PACKAGE_URL: "@anthropic-ai/claude-code",
    README_URL: "https://docs.anthropic.com/s/claude-code",
    VERSION: "1.0.98"
  }.VERSION} (Claude Code)`, "-v, --version", "Output the version number");
  A.addOption(new kE("--teleport [session]", "Resume a teleport session, optionally specify session ID").hideHelp());
  A.addOption(new kE("--remote <description>", "Create a remote session with the given description").hideHelp());
  let B = A.command("config").description("Manage configuration (eg. claude config set -g theme dark)").helpOption("-h, --help", "Display help for command");
  B.command("get <key>").description("Get a config value").option("-g, --global", "Use global config").helpOption("-h, --help", "Display help for command").action(async (Z, {
    global: G
  }) => {
    await Gb(Zb(), "default", false, false, undefined);
    J1("tengu_config_get", {
      key: Z,
      global: G
    });
    nG(`${JSON.stringify(yN2(Z, G ?? false))}
`);
    process.exit(0);
  });
  B.command("set <key> <value>").description("Set a config value").option("-g, --global", "Use global config").helpOption("-h, --help", "Display help for command").action(async (Z, G, {
    global: Y
  }) => {
    await Gb(Zb(), "default", false, false, undefined);
    J1("tengu_config_set", {
      key: Z,
      global: Y
    });
    kN2(Z, G, Y ?? false);
    nG(`Set ${Z} to ${G}
`);
    process.exit(0);
  });
  B.command("remove <key> [values...]").alias("rm").description("Remove a config value or items from a config array").option("-g, --global", "Use global config").helpOption("-h, --help", "Display help for command").action(async (Z, G, {
    global: Y
  }) => {
    await Gb(Zb(), "default", false, false, undefined);
    if (Fo(Z, Y ?? false) && G && G.length > 0) {
      let I = G.flatMap(W => W.includes(",") ? W.split(",") : W).map(W => W.trim()).filter(W => W.length > 0);
      if (I.length === 0) {
        console.error("Error: No valid values provided");
        process.exit(1);
      }
      J1("tengu_config_remove", {
        key: Z,
        global: Y,
        count: G.length
      });
      RN2(Z, I, Y ?? false, false);
      console.log(`Removed from ${Z} in ${Y ? "global" : "project"} config: ${I.join(", ")}`);
    } else {
      J1("tengu_config_delete", {
        key: Z,
        global: Y
      });
      _N2(Z, Y ?? false);
      nG(`${JSON.stringify(`Removed ${Z}`)}
`);
    }
    process.exit(0);
  });
  B.command("list").alias("ls").description("List all config values").option("-g, --global", "Use global config", false).helpOption("-h, --help", "Display help for command").action(async ({
    global: Z
  }) => {
    await Gb(Zb(), "default", false, false, undefined);
    J1("tengu_config_list", {
      global: Z
    });
    nG(`${JSON.stringify(xN2(Z ?? false), null, 2)}
`);
    process.exit(0);
  });
  B.command("add <key> <values...>").description("Add items to a config array (space or comma separated)").option("-g, --global", "Use global config").helpOption("-h, --help", "Display help for command").action(async (Z, G, {
    global: Y
  }) => {
    await Gb(Zb(), "default", false, false, undefined);
    let I = G.flatMap(W => W.includes(",") ? W.split(",") : W).map(W => W.trim()).filter(W => W.length > 0);
    if (I.length === 0) {
      console.error("Error: No valid values provided");
      process.exit(1);
    }
    J1("tengu_config_add", {
      key: Z,
      global: Y,
      count: G.length
    });
    pM1(Z, I, Y ?? false, false);
    console.log(`Added to ${Z} in ${Y ? "global" : "project"} config: ${I.join(", ")}`);
    process.exit(0);
  });
  let Q = A.command("mcp").description("Configure and manage MCP servers").helpOption("-h, --help", "Display help for command");
  Q.command("serve").description("Start the Claude Code MCP server").helpOption("-h, --help", "Display help for command").option("-d, --debug", "Enable debug mode", () => true).option("--verbose", "Override verbose mode setting from config", () => true).action(async ({
    debug: Z,
    verbose: G
  }) => {
    let Y = Zb();
    J1("tengu_mcp_start", {});
    if (!OP0(Y)) {
      console.error(`Error: Directory ${Y} does not exist`);
      process.exit(1);
    }
    try {
      await Gb(Y, "default", false, false, undefined);
      await glB(Y, Z ?? false, G ?? false);
    } catch (I) {
      console.error("Error: Failed to start MCP server:", I);
      process.exit(1);
    }
  });
  Q.command("add <name> <commandOrUrl> [args...]").description("Add a server").option("-s, --scope <scope>", "Configuration scope (local, user, or project)", "local").option("-t, --transport <transport>", "Transport type (stdio, sse, http)", "stdio").option("-e, --env <env...>", "Set environment variables (e.g. -e KEY=value)").option("-H, --header <header...>", "Set WebSocket headers (e.g. -H \"X-Api-Key: abc123\" -H \"X-Custom: value\")").helpOption("-h, --help", "Display help for command").action(async (Z, G, Y, I) => {
    if (!Z) {
      console.error("Error: Server name is required.");
      console.error("Usage: claude mcp add <name> <command> [args...]");
      process.exit(1);
    } else if (!G) {
      console.error("Error: Command is required when server name is provided.");
      console.error("Usage: claude mcp add <name> <command> [args...]");
      process.exit(1);
    }
    try {
      let W = lQ1(I.scope);
      let J = _XA(I.transport);
      J1("tengu_mcp_add", {
        type: J,
        scope: W,
        source: "command",
        transport: J
      });
      if (J === "sse") {
        if (!G) {
          console.error("Error: URL is required for SSE transport.");
          process.exit(1);
        }
        let X = I.header ? cr1(I.header) : undefined;
        Kh(Z, {
          type: "sse",
          url: G,
          headers: X
        }, W);
        process.stdout.write(`Added SSE MCP server ${Z} with URL: ${G} to ${W} config
`);
        if (X) {
          process.stdout.write(`Headers: ${JSON.stringify(X, null, 2)}
`);
        }
      } else if (J === "http") {
        if (!G) {
          console.error("Error: URL is required for HTTP transport.");
          process.exit(1);
        }
        let X = I.header ? cr1(I.header) : undefined;
        Kh(Z, {
          type: "http",
          url: G,
          headers: X
        }, W);
        process.stdout.write(`Added HTTP MCP server ${Z} with URL: ${G} to ${W} config
`);
        if (X) {
          process.stdout.write(`Headers: ${JSON.stringify(X, null, 2)}
`);
        }
      } else {
        let X = L6A(I.env);
        Kh(Z, {
          type: "stdio",
          command: G,
          args: Y || [],
          env: X
        }, W);
        process.stdout.write(`Added stdio MCP server ${Z} with command: ${G} ${(Y || []).join(" ")} to ${W} config
`);
      }
      process.stdout.write(`File modified: ${Fz(W)}
`);
      process.exit(0);
    } catch (W) {
      console.error(W.message);
      process.exit(1);
    }
  });
  Q.command("remove <name>").description("Remove an MCP server").option("-s, --scope <scope>", "Configuration scope (local, user, or project) - if not specified, removes from whichever scope it exists in").helpOption("-h, --help", "Display help for command").action(async (Z, G) => {
    try {
      if (G.scope) {
        let F = lQ1(G.scope);
        J1("tengu_mcp_delete", {
          name: Z,
          scope: F
        });
        Io1(Z, F);
        process.stdout.write(`Removed MCP server ${Z} from ${F} config
`);
        process.stdout.write(`File modified: ${Fz(F)}
`);
        process.exit(0);
      }
      let Y = D9();
      let I = V0();
      let {
        servers: W
      } = sG("project");
      let J = !!W[Z];
      let X = [];
      if (Y.mcpServers?.[Z]) {
        X.push("local");
      }
      if (J) {
        X.push("project");
      }
      if (I.mcpServers?.[Z]) {
        X.push("user");
      }
      if (X.length === 0) {
        process.stderr.write(`No MCP server found with name: "${Z}"
`);
        process.exit(1);
      } else if (X.length === 1) {
        let F = X[0];
        J1("tengu_mcp_delete", {
          name: Z,
          scope: F
        });
        Io1(Z, F);
        process.stdout.write(`Removed MCP server "${Z}" from ${F} config
`);
        process.stdout.write(`File modified: ${Fz(F)}
`);
        process.exit(0);
      } else {
        process.stderr.write(`MCP server "${Z}" exists in multiple scopes:
`);
        X.forEach(F => {
          process.stderr.write(`  - ${Xh(F)} (${Fz(F)})
`);
        });
        process.stderr.write(`
To remove from a specific scope, use:
`);
        X.forEach(F => {
          process.stderr.write(`  claude mcp remove "${Z}" -s ${F}
`);
        });
        process.exit(1);
      }
    } catch (Y) {
      process.stderr.write(`${Y.message}
`);
      process.exit(1);
    }
  });
  Q.command("list").description("List configured MCP servers").helpOption("-h, --help", "Display help for command").action(async () => {
    J1("tengu_mcp_list", {});
    let Z = qN();
    if (Object.keys(Z).length === 0) {
      console.log("No MCP servers configured. Use `claude mcp add` to add a server.");
    } else {
      console.log(`Checking MCP server health...
`);
      for (let [G, Y] of Object.entries(Z)) {
        let I = await SpB(G, Y);
        if (Y.type === "sse") {
          console.log(`${G}: ${Y.url} (SSE) - ${I}`);
        } else if (Y.type === "http") {
          console.log(`${G}: ${Y.url} (HTTP) - ${I}`);
        } else if (!Y.type || Y.type === "stdio") {
          let W = Array.isArray(Y.args) ? Y.args : [];
          console.log(`${G}: ${Y.command} ${W.join(" ")} - ${I}`);
        }
      }
    }
    process.exit(0);
  });
  Q.command("get <name>").description("Get details about an MCP server").helpOption("-h, --help", "Display help for command").action(async Z => {
    J1("tengu_mcp_get", {
      name: Z
    });
    let G = mi(Z);
    if (!G) {
      console.error(`No MCP server found with name: ${Z}`);
      process.exit(1);
    }
    console.log(`${Z}:`);
    console.log(`  Scope: ${Xh(G.scope)}`);
    let Y = await SpB(Z, G);
    console.log(`  Status: ${Y}`);
    if (G.type === "sse") {
      console.log("  Type: sse");
      console.log(`  URL: ${G.url}`);
      if (G.headers) {
        console.log("  Headers:");
        for (let [I, W] of Object.entries(G.headers)) {
          console.log(`    ${I}: ${W}`);
        }
      }
    } else if (G.type === "http") {
      console.log("  Type: http");
      console.log(`  URL: ${G.url}`);
      if (G.headers) {
        console.log("  Headers:");
        for (let [I, W] of Object.entries(G.headers)) {
          console.log(`    ${I}: ${W}`);
        }
      }
    } else if (G.type === "stdio") {
      console.log("  Type: stdio");
      console.log(`  Command: ${G.command}`);
      let I = Array.isArray(G.args) ? G.args : [];
      console.log(`  Args: ${I.join(" ")}`);
      if (G.env) {
        console.log("  Environment:");
        for (let [W, J] of Object.entries(G.env)) {
          console.log(`    ${W}=${J}`);
        }
      }
    }
    console.log(`
To remove this server, run: claude mcp remove "${Z}" -s ${G.scope}`);
    process.exit(0);
  });
  Q.command("add-json <name> <json>").description("Add an MCP server (stdio or SSE) with a JSON string").option("-s, --scope <scope>", "Configuration scope (local, user, or project)", "local").helpOption("-h, --help", "Display help for command").action(async (Z, G, Y) => {
    try {
      let I = lQ1(Y.scope);
      let W = S3(G);
      Kh(Z, W, I);
      let J = W && typeof W === "object" && "type" in W ? String(W.type || "stdio") : "stdio";
      J1("tengu_mcp_add", {
        scope: I,
        source: "json",
        type: J
      });
      console.log(`Added ${J} MCP server ${Z} to ${I} config`);
      process.exit(0);
    } catch (I) {
      console.error(I.message);
      process.exit(1);
    }
  });
  Q.command("add-from-claude-desktop").description("Import MCP servers from Claude Desktop (Mac and WSL only)").option("-s, --scope <scope>", "Configuration scope (local, user, or project)", "local").helpOption("-h, --help", "Display help for command").action(async Z => {
    try {
      let G = lQ1(Z.scope);
      let Y = JQ();
      J1("tengu_mcp_add", {
        scope: G,
        platform: Y,
        source: "desktop"
      });
      let I = PlB();
      if (Object.keys(I).length === 0) {
        console.log("No MCP servers found in Claude Desktop configuration or configuration file does not exist.");
        process.exit(0);
      }
      let {
        unmount: W
      } = K5(L7.default.createElement(h7, null, L7.default.createElement(RlB, {
        servers: I,
        scope: G,
        onDone: () => {
          W();
        }
      })), {
        exitOnCtrlC: true
      });
    } catch (G) {
      console.error(G.message);
      process.exit(1);
    }
  });
  Q.command("reset-project-choices").description("Reset all approved and rejected project-scoped (.mcp.json) servers within this project").helpOption("-h, --help", "Display help for command").action(async () => {
    J1("tengu_mcp_reset_mcpjson_choices", {});
    let Z = D9();
    u8({
      ...Z,
      enabledMcpjsonServers: [],
      disabledMcpjsonServers: [],
      enableAllProjectMcpServers: false
    });
    console.log("All project-scoped (.mcp.json) server approvals and rejections have been reset.");
    console.log("You will be prompted for approval next time you start Claude Code.");
    process.exit(0);
  });
  A.command("migrate-installer").description("Migrate from global npm installation to local installation").helpOption("-h, --help", "Display help for command").action(async () => {
    if (U_()) {
      console.log("Already running from local installation. No migration needed.");
      process.exit(0);
    }
    J1("tengu_migrate_installer_command", {});
    await new Promise(Z => {
      let {
        waitUntilExit: G
      } = K5(L7.default.createElement(h7, null, L7.default.createElement(P01, null)));
      G().then(() => {
        Z();
      });
    });
    process.exit(0);
  });
  A.command("setup-token").description("Set up a long-lived authentication token (requires Claude subscription)").helpOption("-h, --help", "Display help for command").action(async () => {
    J1("tengu_setup_token_command", {});
    await G3();
    if (!EU()) {
      process.stderr.write(o1.yellow(`Warning: You already have authentication configured via environment variable or API key helper.
`));
      process.stderr.write(o1.yellow(`The setup-token command will create a new OAuth token which you can use instead.
`));
    }
    await new Promise(Z => {
      let {
        unmount: G
      } = K5(L7.default.createElement(vv, {
        onDone: () => {
          G();
          Z();
        },
        mode: "setup-token",
        startingMessage: "This will guide you through long-lived (1-year) auth token setup for your Claude account. Claude subscription required."
      }));
    });
    process.exit(0);
  });
  A.command("doctor").description("Check the health of your Claude Code auto-updater").helpOption("-h, --help", "Display help for command").action(async () => {
    J1("tengu_doctor_command", {});
    await new Promise(Z => {
      let {
        unmount: G
      } = K5(L7.default.createElement(h7, null, L7.default.createElement(uf1, {
        dynamicMcpConfig: undefined,
        isStrictMcpConfig: false
      }, L7.default.createElement(Rb1, {
        onDone: () => {
          G();
          Z();
        }
      }))), {
        exitOnCtrlC: false
      });
    });
    process.exit(0);
  });
  A.command("update").description("Check for updates and install if available").helpOption("-h, --help", "Display help for command").action(LpB);
  A.command("install [target]").description("Install Claude Code native build. Use [target] to specify version (stable, latest, or specific version)").option("--force", "Force installation even if already installed").helpOption("-h, --help", "Display help for command").action(async (Z, G) => {
    await Gb(Zb(), "default", false, false, undefined);
    await new Promise(Y => {
      let I = [];
      if (Z) {
        I.push(Z);
      }
      if (G.force) {
        I.push("--force");
      }
      TpB.call(() => {
        Y();
        process.exit(0);
      }, {}, I);
    });
  });
  await A.parseAsync(process.argv);
  return A;
}