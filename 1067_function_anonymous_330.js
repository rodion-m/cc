(mo5, er0) => {
  var gp1 = process.platform === "win32";
  function up1(A, B) {
    return Object.assign(new Error(`${B} ${A.command} ENOENT`), {
      code: "ENOENT",
      errno: "ENOENT",
      syscall: `${B} ${A.command}`,
      path: A.command,
      spawnargs: A.args
    });
  }
  function jvQ(A, B) {
    if (!gp1) {
      return;
    }
    let Q = A.emit;
    A.emit = function (Z, G) {
      if (Z === "exit") {
        let Y = tr0(G, B);
        if (Y) {
          return Q.call(A, "error", Y);
        }
      }
      return Q.apply(A, arguments);
    };
  }
  function tr0(A, B) {
    if (gp1 && A === 1 && !B.file) {
      return up1(B.original, "spawn");
    }
    return null;
  }
  function yvQ(A, B) {
    if (gp1 && A === 1 && !B.file) {
      return up1(B.original, "spawnSync");
    }
    return null;
  }
  er0.exports = {
    hookChildProcess: jvQ,
    verifyENOENT: tr0,
    verifyENOENTSync: yvQ,
    notFoundError: up1
  };
}