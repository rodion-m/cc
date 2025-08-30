async function (A) {
  let {
    messages: B,
    systemPrompt: Q,
    userContext: Z,
    systemContext: G,
    toolUseContext: Y,
    querySource: I
  } = A;
  if (I !== "repl_main_thread") {
    return;
  }
  if (!fM5(B)) {
    return;
  }
  let W = qy1(Y.readFileState);
  let J = {
    ...Y,
    readFileState: W
  };
  let {
    memoryPath: X,
    currentMemory: F
  } = await hM5(J);
  let V = await JPB(F, X);
  let K = sA({
    content: V
  });
  let H = gM5();
  let D = qmB(B, Q, Z, G, y$.firstParty)(K, H.canUseTool, J, H.promptCategory, "session_memory");
  for await (let C of D);
}