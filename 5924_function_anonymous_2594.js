A => {
  let B = A.match(/^([^:]+):(\d+)$/);
  let Q = B[1];
  let Z = B[2];
  if (!gr2.safeParse(Q).success) {
    throw new Error("Invalid domain name");
  }
  let Y = rK0.safeParse(Z);
  if (!Y.success) {
    throw new Error("Invalid port number");
  }
  let I = Y.data;
  return {
    host: Q,
    port: I
  };
}