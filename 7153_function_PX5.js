function PX5(A, B) {
  let Q = Wb1(bN0(), `${A}-agent-${A}.json`);
  let Z = Wb1(bN0(), `${B}-agent-${B}.json`);
  try {
    let G = VPB(Q);
    if (G.length === 0) {
      return false;
    }
    KPB(G, Z);
    return true;
  } catch (G) {
    w1(G instanceof Error ? G : new Error(String(G)));
    return false;
  }
}