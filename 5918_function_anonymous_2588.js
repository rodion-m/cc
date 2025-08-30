A => {
  let B = A.match(/^\[([^\]]+)\]:(\d+)$/);
  let Q = B[1];
  let Z = B[2];
  if (Qe(Q) !== 6) {
    throw new Error("Invalid IPv6 address in bracket notation");
  }
  let G = rK0.safeParse(Z);
  if (!G.success) {
    throw new Error("Invalid port number");
  }
  let Y = G.data;
  return {
    host: Q,
    port: Y
  };
}