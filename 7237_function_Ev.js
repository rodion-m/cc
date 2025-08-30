async function Ev(A, B) {
  Db1 = false;
  if (I9(process.env.DISABLE_MICROCOMPACT)) {
    return {
      messages: A
    };
  }
  I9(process.env.USE_API_CONTEXT_MANAGEMENT);
  let Q = B !== undefined;
  let Z = Q ? B : SF5;
  let G = [];
  let Y = new Map();
  for (let K of A) {
    if ((K.type === "user" || K.type === "assistant") && Array.isArray(K.message.content)) {
      for (let H of K.message.content) {
        if (H.type === "tool_use" && kF5.has(H.name)) {
          if (!nN0.has(H.id)) {
            G.push(H.id);
          }
        } else if (H.type === "tool_result" && G.includes(H.tool_use_id)) {
          let z = xF5(H.tool_use_id, H);
          Y.set(H.tool_use_id, z);
        }
      }
    }
  }
  let I = G.slice(-jF5);
  let W = Array.from(Y.values()).reduce((K, H) => K + H, 0);
  let J = 0;
  let X = new Set();
  for (let K of G) {
    if (I.includes(K)) {
      continue;
    }
    if (W - J > Z) {
      X.add(K);
      J += Y.get(K) || 0;
    }
  }
  if (!Q) {
    let K = IX(A);
    if (!WS(K).isAboveWarningThreshold || J < PF5) {
      X.clear();
      J = 0;
    }
  }
  let F = K => {
    return nN0.has(K) || X.has(K);
  };
  X.size > 0;
  if (X.size > 0) {
    A.filter(H => H && H.type === "attachment" && H.attachment.type === "memory" && !aN0.has(H.uuid)).map(H => ({
      uuid: H.uuid
    })).forEach(H => aN0.add(H.uuid));
  }
  let V = [];
  for (let K of A) {
    if (K.type === "attachment" && aN0.has(K.uuid)) {
      continue;
    }
    if (K.type !== "user" && K.type !== "assistant") {
      V.push(K);
      continue;
    }
    if (!Array.isArray(K.message.content)) {
      V.push(K);
      continue;
    }
    if (K.type === "user") {
      let H = [];
      for (let z of K.message.content) {
        if (z.type === "tool_result" && F(z.tool_use_id)) {
          H.push({
            ...z,
            content: "[Old tool result content cleared]"
          });
        } else {
          H.push(z);
        }
      }
      if (H.length > 0) {
        V.push({
          ...K,
          message: {
            ...K.message,
            content: H
          }
        });
      }
    } else {
      let H = [];
      for (let z of K.message.content) {
        H.push(z);
      }
      V.push({
        ...K,
        message: {
          ...K.message,
          content: H
        }
      });
    }
  }
  for (let K of X) {
    nN0.add(K);
  }
  if (X.size > 0) {
    J1("tengu_microcompact", {
      toolsCompacted: X.size,
      totalUncompactedTokens: W,
      tokensAfterCompaction: W - J,
      tokensSaved: J,
      triggerType: Q ? "manual" : "auto"
    });
    Db1 = true;
    bF5();
    return {
      messages: V
    };
  }
  return {
    messages: V
  };
}