A => {
  let B = A.match(/^(\d+\.\d+\.\d+\.\d+):(\d+)$/);
  let Q = B[1];
  let Z = B[2];
  if (Qe(Q) !== 4) {
    throw new Error("Invalid IPv4 address format");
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