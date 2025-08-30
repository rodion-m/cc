removeItem(A) {
    this.cache.delete(A);
    let B = encodeURIComponent(A);
    let Q = E81.join(Do(), B);
    if (!dN2(Q)) {
      return;
    }
    try {
      Ka4(Q);
    } catch (Z) {
      w1(Z);
    }
  }