function Y99(A, B, Q, Z) {
  let {
    rgPath: G,
    rgArgs: Y
  } = es1();
  return B99(G, [...Y, ...A, B], {
    maxBuffer: G99,
    signal: Q,
    timeout: JQ() === "wsl" ? 60000 : 10000
  }, Z);
}