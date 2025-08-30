async function jb6(A) {
  let B = Date.now();
  let Q = null;
  let Z = null;
  let G = Fm;
  for await (let I of A) {
    switch (I.type) {
      case "message_start":
        Z = Date.now() - B;
        G = Km(G, I.message.usage);
        break;
      case "message_delta":
        G = Km(G, I.usage);
        Q = I.delta.stop_reason;
        break;
      default:
        break;
    }
  }
  let Y = await A.finalMessage();
  return {
    message: Sb6(Y),
    stopReason: Q,
    ttftMs: Z,
    usage: G
  };
}