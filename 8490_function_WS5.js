function WS5(A, B, Q, Z, G, Y, I, W, J, X) {
  let F = [];
  let V = () => F;
  let K = T => {
    F = F.filter(M => !T.includes(M));
  };
  let H = false;
  let z = false;
  let D = new UP0();
  let C = YpB(I);
  let w = B();
  let L;
  let N = async () => {
    let {
      clients: T,
      tools: M
    } = await VQB(J, (P, _) => A.sendMcpMessage(P, _));
    Z = [...Z, ...T];
    Y.push(...M);
    H = true;
    try {
      while (F.length > 0) {
        let P = F.shift();
        if (P.mode !== "prompt") {
          throw new Error("only prompt commands are supported in streaming mode");
        }
        let _ = P.value;
        L = E4();
        for await (let b of GpB({
          commands: G,
          prompt: _,
          promptUuid: P.uuid,
          cwd: IS5(),
          tools: Y,
          verbose: X.verbose,
          mcpClients: Z,
          maxTurns: X.maxTurns,
          canUseTool: W,
          userSpecifiedModel: X.userSpecifiedModel,
          fallbackModel: X.fallbackModel,
          mutableMessages: C,
          customSystemPrompt: X.systemPrompt,
          appendSystemPrompt: X.appendSystemPrompt,
          getToolPermissionContext: B,
          setToolPermissionContext: Q,
          getQueuedCommands: V,
          removeQueuedCommands: K,
          abortController: L,
          replayUserMessages: X.replayUserMessages
        })) {
          if (b.type !== "assistant" && b.type !== "user" || !b.parent_tool_use_id) {
            C.push(b);
          }
          D.enqueue(b);
        }
      }
    } catch (P) {
      C5(1);
      return;
    } finally {
      H = false;
    }
    if (z) {
      D.done();
    }
  };
  (async () => {
    let T = false;
    for await (let M of A.structuredInput) {
      if (M.type === "control_request") {
        if (M.request.subtype === "interrupt") {
          if (L) {
            L.abort();
          }
          D.enqueue({
            type: "control_response",
            response: {
              subtype: "success",
              request_id: M.request_id
            }
          });
        } else if (M.request.subtype === "initialize") {
          await FS5(M.request, M.request_id, T, D, G, A);
          T = true;
        } else if (M.request.subtype === "set_permission_mode") {
          Q(VS5(M.request, M.request_id, w, D));
        }
        continue;
      } else if (M.type === "control_response") {
        continue;
      }
      T = true;
      F.push({
        mode: "prompt",
        value: M.message.content,
        uuid: M.uuid
      });
      if (!H) {
        N();
      }
    }
    z = true;
    if (!H) {
      D.done();
    }
  })();
  return D;
}