async function AV5({
  setMessages: A,
  readFileState: B
}) {
  await R_1("clear");
  await G3();
  A([]);
  PV.cache.clear?.();
  sW.cache.clear?.();
  vU(KQ());
  B.clear();
  so0();
  await EVA();
  let Q = await VE("clear");
  if (Q.length > 0) {
    A(Q);
  }
}