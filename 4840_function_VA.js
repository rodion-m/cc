async function $VA(A, B) {
  RK1(A);
  LN().setRemoteIngressUrl(B);
  try {
    let Z = (await KVA(A, B)) || [];
    let G = M1();
    let Y = S$(pi);
    try {
      G.statSync(Y);
    } catch {
      G.mkdirSync(Y);
    }
    let I = wo1(A);
    if (G.existsSync(I)) {
      G.unlinkSync(I);
    }
    for (let W of Z) {
      G.appendFileSync(I, `${JSON.stringify(W)}
`);
    }
    x1(`Hydrated ${Z.length} entries from remote server`);
    return Z.length > 0;
  } catch (Z) {
    x1(`Error hydrating session from remote: ${Z}`);
    return false;
  }
}