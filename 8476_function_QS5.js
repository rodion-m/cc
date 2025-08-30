async function QS5(A, B, Q) {
  let Z = await qP0();
  x1(`Current branch before teleport: '${Z}'`);
  if (B) {
    x1(`Switching to branch '${B}'...`);
    await AS5(B);
    await BS5(B);
    let W = await qP0();
    x1(`Branch after checkout: '${W}'`);
  } else {
    x1("No branch specified, staying on current branch");
  }
  if (!A || !Array.isArray(A)) {
    throw new Error("Invalid conversation data: messages is not an array");
  }
  x1(`Converting ${A.length} SDK messages to internal format...`);
  let G = EP0(A);
  x1(`Successfully converted ${G.length} messages from ${A.length} original`);
  let Y = await qP0();
  return {
    messages: [...G, sP5(), aP5()],
    branchName: Y
  };
}