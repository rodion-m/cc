function O_6(A, B, Q) {
  if (!B) {
    throw new Error("client_secret_basic authentication requires a client_secret");
  }
  let Z = btoa(`${A}:${B}`);
  Q.set("Authorization", `Basic ${Z}`);
}