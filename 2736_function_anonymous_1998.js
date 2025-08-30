(_V7, PqB) => {
  var U5 = PqB.exports = U$0();
  U5.build = "light";
  function r85(A, B, Q) {
    if (typeof B === "function") {
      Q = B;
      B = new U5.Root();
    } else if (!B) {
      B = new U5.Root();
    }
    return B.load(A, Q);
  }
  U5.load = r85;
  function o85(A, B) {
    if (!B) {
      B = new U5.Root();
    }
    return B.loadSync(A);
  }
  U5.loadSync = o85;
  U5.encoder = bw0();
  U5.decoder = Ow0();
  U5.verifier = Pw0();
  U5.converter = yw0();
  U5.ReflectionObject = pm();
  U5.Namespace = $11();
  U5.Root = Kv1();
  U5.Enum = mw();
  U5.Type = Xv1();
  U5.Field = Zv();
  U5.OneOf = C11();
  U5.MapField = Zv1();
  U5.Service = Yv1();
  U5.Method = Gv1();
  U5.Message = Iv1();
  U5.wrappers = kw0();
  U5.types = lm();
  U5.util = nW();
  U5.ReflectionObject._configure(U5.Root);
  U5.Namespace._configure(U5.Type, U5.Service, U5.Enum);
  U5.Root._configure(U5.Type);
  U5.Field._configure(U5.Type);
}