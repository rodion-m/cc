function A(B) {
  w21.prototype[B] = function (Q, Z) {
    return this.request(Z$(Z || {}, {
      method: B,
      url: Q,
      data: (Z || {}).data
    }));
  };
}