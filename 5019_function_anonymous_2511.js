() => {
  if (process.platform === "darwin") {
    let B = F91();
    try {
      let Q = a7(`security find-generic-password -a $USER -w -s "${B}"`);
      if (Q) {
        return {
          key: Q,
          source: "/login managed key"
        };
      }
    } catch (Q) {
      w1(Q);
    }
  }
  let A = V0();
  if (!A.primaryApiKey) {
    return null;
  }
  return {
    key: A.primaryApiKey,
    source: "/login managed key"
  };
}