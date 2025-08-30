function () {
  try {
    var A = HK(Object, "defineProperty");
    A({}, "", {});
    return A;
  } catch (B) {}
}