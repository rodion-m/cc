function GQB(A, B) {
  let Q = Kz();
  let Z = Q.read();
  if (!Z?.mcpOAuth) {
    return;
  }
  let G = Ym(A, B);
  if (Z.mcpOAuth[G]) {
    delete Z.mcpOAuth[G];
    Q.update(Z);
    $2(A, "Cleared stored tokens");
  }
}