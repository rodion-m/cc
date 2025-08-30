async function cZ1(A, B) {
  let Q = IQB(A, B);
  try {
    let Z = await ke(A, B);
    if (Z.type === "connected") {
      await Z.cleanup();
    }
  } catch {}
  ke.cache.delete(Q);
}