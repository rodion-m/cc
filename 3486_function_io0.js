function io0(A) {
  function B(Q, ...Z) {
    if (!Array.isArray(Q)) {
      return io0({
        ...A,
        ...Q
      });
    }
    let [G, ...Y] = Vi1(Q, Z);
    return zi1(G, Y, co0(A));
  }
  B.sync = (Q, ...Z) => {
    if (!Array.isArray(Q)) {
      throw new TypeError("Please use $(options).sync`command` instead of $.sync(options)`command`.");
    }
    let [G, ...Y] = Vi1(Q, Z);
    return Di1(G, Y, co0(A));
  };
  return B;
}