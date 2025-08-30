async function J_1(A, B, Q, Z, G, Y) {
  for await (let I of JC0(A, async function* () {
    yield* lQB(A, B, Q, Z, G, Y);
  })) {
    if (I.type === "assistant") {
      return I;
    }
  }
  throw new Error("No assistant message found");
}