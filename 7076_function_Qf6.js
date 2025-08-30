async function Qf6(A, B, Q, Z) {
  let G = await B.callback(Q, A, Z);
  return {
    ...K9B(G, "callback"),
    outcome: "success"
  };
}