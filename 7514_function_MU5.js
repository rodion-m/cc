async function MU5(A, B, Q, Z) {
  let G = M1();
  if (G.existsSync(B)) {
    G.rmSync(B, {
      recursive: true,
      force: true
    });
  }
  let Y = Nd();
  let J = (await GB.get(`${Q}/${A}/manifest.json`, {
    timeout: 10000,
    responseType: "json",
    ...Z
  })).data.platforms[Y];
  if (!J) {
    throw new Error(`Platform ${Y} not found in manifest for version ${A}`);
  }
  let X = J.checksum;
  let F = nf1(Y);
  let V = `${Q}/${A}/${Y}/${F}`;
  G.mkdirSync(B);
  let K = wU5(B, F);
  await LU5(V, X, K, Z || {});
}