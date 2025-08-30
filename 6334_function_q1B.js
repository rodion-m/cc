async function q1B(A, B, Q) {
  if (yo2(A.command)) {
    let Y = wx(A.command);
    let I = {
      type: "other",
      reason: Y.behavior === "ask" && Y.message ? Y.message : "This command uses shell operators that require approval for safety"
    };
    return {
      behavior: "ask",
      message: nF(Q, yQ.name, I),
      decisionReason: I
    };
  }
  let Z = XH0(A.command);
  let G = Z.findIndex(Y => Y === "|");
  if (G >= 0) {
    let Y = Z.slice(0, G);
    let I = Z.slice(G + 1);
    return NS6(A, Y, I, B, Q);
  }
  return {
    behavior: "passthrough",
    message: "No special operators found in command"
  };
}