function p2B(A, B, Q, Z) {
  let {
    client_id: G,
    client_secret: Y
  } = B;
  switch (A) {
    case "client_secret_basic":
      O_6(G, Y, Q);
      return;
    case "client_secret_post":
      R_6(G, Y, Z);
      return;
    case "none":
      T_6(G, Z);
      return;
    default:
      throw new Error(`Unsupported client authentication method: ${A}`);
  }
}