async *call(A, B) {
    let Q = performance.now();
    let {
      query: Z
    } = A;
    let G = sA({
      content: "Perform a web search for the query: " + Z
    });
    let Y = JL5(A);
    let I = be([G], ["You are an assistant for performing a web search tool use"], B.options.maxThinkingTokens, [], B.abortController.signal, {
      getToolPermissionContext: B.getToolPermissionContext,
      model: GY(),
      prependCLISysprompt: true,
      toolChoice: undefined,
      isNonInteractiveSession: B.options.isNonInteractiveSession,
      extraToolSchemas: [Y],
      promptCategory: "web_search_tool"
    });
    let W = [];
    let J = null;
    let X = "";
    let F = 0;
    let V = new Map();
    for await (let w of I) {
      W.push(w);
      if (w.type === "stream_event" && w.event?.type === "content_block_start") {
        let L = w.event.content_block;
        if (L && L.type === "server_tool_use") {
          J = L.id;
          X = "";
          continue;
        }
      }
      if (J && w.type === "stream_event" && w.event?.type === "content_block_delta") {
        let L = w.event.delta;
        if (L?.type === "input_json_delta" && L.partial_json) {
          X += L.partial_json;
          try {
            let N = X.match(/"query"\s*:\s*"((?:[^"\\]|\\.)*)"/);
            if (N && N[1]) {
              let T = JSON.parse("\"" + N[1] + "\"");
              if (!V.has(J) || V.get(J) !== T) {
                V.set(J, T);
                F++;
                yield {
                  type: "progress",
                  toolUseID: `search-progress-${F}`,
                  data: {
                    type: "query_update",
                    query: T
                  }
                };
              }
            }
          } catch {}
        }
      }
      if (w.type === "stream_event" && w.event?.type === "content_block_start") {
        let L = w.event.content_block;
        if (L && L.type === "web_search_tool_result") {
          let N = L.tool_use_id;
          let T = V.get(N) || Z;
          let M = L.content;
          F++;
          yield {
            type: "progress",
            toolUseID: N || `search-progress-${F}`,
            data: {
              type: "search_results_received",
              resultCount: Array.isArray(M) ? M.length : 0,
              query: T
            }
          };
        }
      }
    }
    let H = W.filter(w => w.type === "assistant").flatMap(w => w.message.content);
    let D = (performance.now() - Q) / 1000;
    yield {
      type: "result",
      data: XL5(H, Z, D)
    };
  }