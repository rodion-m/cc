(V48, $y) => {
  var Bi = q5A();
  var {
    toPromise: OH1,
    toSync: RH1,
    toSyncOptions: Ss1
  } = L5A();
  async function M5A(A, B) {
    let Q = await OH1(Bi.lock)(A, B);
    return OH1(Q);
  }
  function $B9(A, B) {
    let Q = RH1(Bi.lock)(A, Ss1(B));
    return RH1(Q);
  }
  function wB9(A, B) {
    return OH1(Bi.unlock)(A, B);
  }
  function qB9(A, B) {
    return RH1(Bi.unlock)(A, Ss1(B));
  }
  function NB9(A, B) {
    return OH1(Bi.check)(A, B);
  }
  function LB9(A, B) {
    return RH1(Bi.check)(A, Ss1(B));
  }
  $y.exports = M5A;
  $y.exports.lock = M5A;
  $y.exports.unlock = wB9;
  $y.exports.lockSync = $B9;
  $y.exports.unlockSync = qB9;
  $y.exports.check = NB9;
  $y.exports.checkSync = LB9;
}