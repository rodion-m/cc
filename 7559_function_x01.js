async function x01(A, B, Q) {
  let Z = A;
  await Promise.all([...A.matchAll(sU5), ...A.matchAll(rU5)].map(async G => {
    let Y = G[1]?.trim();
    if (Y) {
      try {
        let I = await O$(yQ, {
          command: Y
        }, B, sU({
          content: []
        }), "");
        if (I.behavior !== "allow") {
          zA(`Bash command permission check failed for command in ${Q}: ${Y}. Error: ${I.message}`);
          throw new FN(`Bash command permission check failed for pattern "${G[0]}": ${I.message || "Permission denied"}`);
        }
        let {
          data: W
        } = await V1B(yQ.call({
          command: Y
        }, B));
        let J = RvB(W.stdout, W.stderr);
        Z = Z.replace(G[0], J);
      } catch (I) {
        if (I instanceof FN) {
          throw I;
        }
        oU5(I, G[0]);
      }
    }
  }));
  return Z;
}