EBA => {
  Object.defineProperty(EBA, "__esModule", {
    value: true
  });
  EBA.joinAllInternals = undefined;
  var clQ = wJ();
  var llQ = ej();
  var plQ = gB1();
  var ilQ = JN();
  var nlQ = aK1();
  function alQ(A, B) {
    return plQ.pipe(nlQ.toArray(), ilQ.mergeMap(function (Q) {
      return A(Q);
    }), B ? llQ.mapOneOrManyArgs(B) : clQ.identity);
  }
  EBA.joinAllInternals = alQ;
}