(G48, Y5A) => {
  Y5A.exports = d29;
  var m29 = Object.getPrototypeOf || function (A) {
    return A.__proto__;
  };
  function d29(A) {
    if (A === null || typeof A !== "object") {
      return A;
    }
    if (A instanceof Object) {
      var B = {
        __proto__: m29(A)
      };
    } else {
      var B = Object.create(null);
    }
    Object.getOwnPropertyNames(A).forEach(function (Q) {
      Object.defineProperty(B, Q, Object.getOwnPropertyDescriptor(A, Q));
    });
    return B;
  }
}