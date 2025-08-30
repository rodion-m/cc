uFB => {
  Object.defineProperty(uFB, "__esModule", {
    value: true
  });
  uFB._export = undefined;
  var gFB = F9();
  var ue6 = CG1();
  function me6(A, B) {
    return new Promise(Q => {
      gFB.context.with(ue6.suppressTracing(gFB.context.active()), () => {
        A.export(B, Z => {
          Q(Z);
        });
      });
    });
  }
  uFB._export = me6;
}