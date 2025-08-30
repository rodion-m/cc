function pgB(A, B, Q) {
  return lgB.useMemo(() => {
    let Z = jN5(A, Q);
    if (!Z) {
      return null;
    }
    let G = B.find(Y => Y.name === Z.name);
    if (!G) {
      return null;
    }
    return {
      tool: G,
      toolUse: Z
    };
  }, [A, Q, B]);
}