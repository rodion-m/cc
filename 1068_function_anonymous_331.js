(do5, Zp) => {
  var Bo0 = X1("child_process");
  var mp1 = or0();
  var dp1 = Ao0();
  function Qo0(A, B, Q) {
    let Z = mp1(A, B, Q);
    let G = Bo0.spawn(Z.command, Z.args, Z.options);
    dp1.hookChildProcess(G, Z);
    return G;
  }
  function kvQ(A, B, Q) {
    let Z = mp1(A, B, Q);
    let G = Bo0.spawnSync(Z.command, Z.args, Z.options);
    G.error = G.error || dp1.verifyENOENTSync(G.status, Z);
    return G;
  }
  Zp.exports = Qo0;
  Zp.exports.spawn = Qo0;
  Zp.exports.sync = kvQ;
  Zp.exports._parse = mp1;
  Zp.exports._enoent = dp1;
}