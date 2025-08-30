(bd5, e_0) => {
  var VBQ = s_0();
  var t_0 = VBQ("%Object.defineProperty%", true);
  var KBQ = o_0()();
  var HBQ = Vm1();
  var zBQ = VX1();
  var UX1 = KBQ ? Symbol.toStringTag : null;
  e_0.exports = function A(B, Q) {
    var Z = arguments.length > 2 && !!arguments[2] && arguments[2].force;
    var G = arguments.length > 2 && !!arguments[2] && arguments[2].nonConfigurable;
    if (typeof Z !== "undefined" && typeof Z !== "boolean" || typeof G !== "undefined" && typeof G !== "boolean") {
      throw new zBQ("if provided, the `overrideIfSet` and `nonConfigurable` options must be booleans");
    }
    if (UX1 && (Z || !HBQ(B, UX1))) {
      if (t_0) {
        t_0(B, UX1, {
          configurable: !G,
          enumerable: false,
          value: Q,
          writable: false
        });
      } else {
        B[UX1] = Q;
      }
    }
  };
}