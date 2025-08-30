async function IV5(A, B) {
  let [Q, Z] = await Promise.all([wv(A, B), iw()]);
  let G = [...Q, ...Object.values(Z)];
  if (G.length < 1) {
    return 0;
  }
  return (await Promise.all(G.filter(I => I.length > 0).map(I => vP([{
    role: "user",
    content: I
  }], [], false)))).reduce((I, W) => I + (W || 0), 0);
}