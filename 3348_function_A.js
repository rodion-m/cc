function A(B) {
  function Q(Z) {
    return function G(Y, I, W) {
      return this.request(Z$(W || {}, {
        method: B,
        headers: Z ? {
          "Content-Type": "multipart/form-data"
        } : {},
        url: Y,
        data: I
      }));
    };
  }
  w21.prototype[B] = Q();
  w21.prototype[B + "Form"] = Q(true);
}