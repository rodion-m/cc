async function sM5(A, B) {
  let Q = await ymB(B);
  let Z = await kmB(B);
  let G = await rM5(B);
  let Y = G !== B ? await ymB(G) : [];
  let I = G !== B ? await kmB(G) : [];
  let W = Array.from(new Set(oM5.concat(Y, I, Q, Z)));
  let J = M1();
  let X = FA1(A, "info");
  let F = FA1(A, "info", "exclude");
  if (!J.existsSync(X)) {
    J.mkdirSync(X);
  }
  J.writeFileSync(F, W.join(`
`), {
    encoding: "utf8",
    flush: true
  });
}