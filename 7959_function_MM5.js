async function* MM5(A, B, Q, Z, G, Y, I, W, J, X) {
  if (I.pendingSteeringAttachments && I.pendingSteeringAttachments.length > 0) {
    let F = [];
    for (let V of I.pendingSteeringAttachments) {
      let K = V.attachment;
      if (K.type === "queued_command") {
        let H = sA({
          content: K.prompt,
          isMeta: true
        });
        F.push(H);
      }
    }
    if (F.length > 0) {
      let V = {
        ...I,
        pendingSteeringAttachments: undefined
      };
      J1("tengu_steering_attachment_resending", {});
      yield* LE({
        messages: [...A, ...B, ...F],
        systemPrompt: Q,
        userContext: Z,
        systemContext: G,
        canUseTool: Y,
        toolUseContext: V,
        autoCompactTracking: W,
        fallbackModel: J,
        promptCategory: X
      });
    }
    return;
  }
}