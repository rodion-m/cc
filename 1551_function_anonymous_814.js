tDA => {
  Object.defineProperty(tDA, "__esModule", {
    value: true
  });
  tDA.splitStream = xK9;
  var rDA = X1("stream");
  var _K9 = sDA();
  var oDA = uy();
  async function xK9(A) {
    if (oDA.isReadableStream(A) || oDA.isBlob(A)) {
      return _K9.splitStream(A);
    }
    let B = new rDA.PassThrough();
    let Q = new rDA.PassThrough();
    A.pipe(B);
    A.pipe(Q);
    return [B, Q];
  }
}