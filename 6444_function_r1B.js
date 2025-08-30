function r1B(A) {
  for (var B = 1; B < arguments.length; B++) {
    var Q = arguments[B] ?? {};
    if (B % 2) {
      s1B(Object(Q), true).forEach(function (Z) {
        Uj6(A, Z, Q[Z]);
      });
    } else if (Object.getOwnPropertyDescriptors) {
      Object.defineProperties(A, Object.getOwnPropertyDescriptors(Q));
    } else {
      s1B(Object(Q)).forEach(function (Z) {
        Object.defineProperty(A, Z, Object.getOwnPropertyDescriptor(Q, Z));
      });
    }
  }
  return A;
}