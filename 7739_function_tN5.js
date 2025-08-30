async function tN5(A, B, Q, Z, G, Y, I, W, J, X) {
  let F = PS(A);
  if (!F) {
    J1("tengu_input_slash_missing", {});
    return {
      messages: [SS(), ...Z, sA({
        content: NM({
          inputString: "Commands are in the form `/command [args]`",
          precedingInputBlocks: B
        }),
        autocheckpoint: W
      })],
      shouldQuery: false
    };
  }
  let {
    commandName: V,
    args: K,
    isMcp: H
  } = F;
  let z = H ? "mcp" : !HuB().has(V) ? "custom" : V;
  if (!rI1(V, G.options.commands)) {
    if (!M1().existsSync(`/${V}`)) {
      if (!A.startsWith("/var") && !A.startsWith("/tmp") && !A.startsWith("/private")) {
        J1("tengu_input_slash_invalid", {
          input: V
        });
        return {
          messages: [SS(), ...Z, sA({
            content: NM({
              inputString: `Unknown slash command: ${V}`,
              precedingInputBlocks: B
            })
          })],
          shouldQuery: false
        };
      }
    }
    J1("tengu_input_prompt", {});
    _w("user_prompt", {
      prompt_length: String(A.length),
      prompt: DC0(A)
    });
    return {
      messages: [sA({
        content: NM({
          inputString: A,
          precedingInputBlocks: B
        }),
        autocheckpoint: W,
        uuid: J
      }), ...Z],
      shouldQuery: true
    };
  }
  let D = sv(V, G.options.commands);
  let C = D.type === "local-jsx";
  let w = D.type === "local";
  if (true) {
    Y(true);
  }
  let {
    messages: N,
    shouldQuery: T,
    allowedTools: M,
    skipHistory: P,
    maxThinkingTokens: _,
    model: b,
    command: j
  } = await AL5(V, K, I, G, B, Q, W, X);
  if (N.length === 0) {
    let u = {
      input: z
    };
    if (j.type === "prompt" && j.pluginInfo) {
      let {
        pluginManifest: o,
        repository: m
      } = j.pluginInfo;
      u.plugin_repository = m;
      u.plugin_name = o.name;
      if (o.version) {
        u.plugin_version = o.version;
      }
    }
    J1("tengu_input_command", u);
    return {
      messages: [],
      shouldQuery: false,
      skipHistory: P,
      maxThinkingTokens: _,
      model: b
    };
  }
  if (N.length === 2 && N[1].type === "user" && typeof N[1].message.content === "string" && N[1].message.content.startsWith("Unknown command:")) {
    if (!A.startsWith("/var") && !A.startsWith("/tmp") && !A.startsWith("/private")) {
      J1("tengu_input_slash_invalid", {
        input: V
      });
    }
    return {
      messages: [SS(), ...N],
      shouldQuery: T,
      allowedTools: M,
      maxThinkingTokens: _,
      model: b
    };
  }
  let l = {
    input: z
  };
  if (j.type === "prompt" && j.pluginInfo) {
    let {
      pluginManifest: u,
      repository: o
    } = j.pluginInfo;
    l.plugin_repository = o;
    l.plugin_name = u.name;
    if (u.version) {
      l.plugin_version = u.version;
    }
  }
  J1("tengu_input_command", l);
  return {
    messages: T ? N : [SS(), ...N],
    shouldQuery: T,
    allowedTools: M,
    maxThinkingTokens: _,
    model: b
  };
}