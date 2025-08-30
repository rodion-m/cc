function (A) {
  A.mergeShapes = (B, Q) => {
    return {
      ...B,
      ...Q
    };
  };
}