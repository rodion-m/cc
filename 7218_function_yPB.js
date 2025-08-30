function yPB(A) {
  let B = {
    toolRequests: new Map(),
    toolResults: new Map(),
    humanMessages: 0,
    assistantMessages: 0,
    localCommandOutputs: 0,
    other: 0,
    attachments: new Map(),
    duplicateFileReads: new Map(),
    total: 0
  };
  let Q = new Map();
  let Z = new Map();
  let G = new Map();
  A.forEach(I => {
    if (I.type === "attachment") {
      let W = I.attachment.type || "unknown";
      B.attachments.set(W, (B.attachments.get(W) || 0) + 1);
    }
  });
  lI(A).forEach(I => {
    let {
      content: W
    } = I.message;
    if (typeof W === "string") {
      let J = f3(W);
      B.total += J;
      if (I.type === "user" && W.includes("local-command-stdout")) {
        B.localCommandOutputs += J;
      } else {
        B[I.type === "user" ? "humanMessages" : "assistantMessages"] += J;
      }
    } else {
      W.forEach(J => DF5(J, I, B, Q, Z, G));
    }
  });
  G.forEach((I, W) => {
    if (I.count > 1) {
      let X = Math.floor(I.totalTokens / I.count) * (I.count - 1);
      B.duplicateFileReads.set(W, {
        count: I.count,
        tokens: X
      });
    }
  });
  return B;
}