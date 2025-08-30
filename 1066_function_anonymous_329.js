(uo5, rr0) => {
  var NvQ = X1("path");
  var ar0 = ur0();
  var sr0 = mr0();
  var LvQ = nr0();
  var MvQ = process.platform === "win32";
  var OvQ = /\.(?:com|exe)$/i;
  var RvQ = /node_modules[\\/].bin[\\/][^\\/]+\.cmd$/i;
  function TvQ(A) {
    A.file = ar0(A);
    let B = A.file && LvQ(A.file);
    if (B) {
      A.args.unshift(A.file);
      A.command = B;
      return ar0(A);
    }
    return A.file;
  }
  function PvQ(A) {
    if (!MvQ) {
      return A;
    }
    let B = TvQ(A);
    let Q = !OvQ.test(B);
    if (A.options.forceShell || Q) {
      let Z = RvQ.test(B);
      A.command = NvQ.normalize(A.command);
      A.command = sr0.command(A.command);
      A.args = A.args.map(Y => sr0.argument(Y, Z));
      let G = [A.command].concat(A.args).join(" ");
      A.args = ["/d", "/s", "/c", `"${G}"`];
      A.command = process.env.comspec || "cmd.exe";
      A.options.windowsVerbatimArguments = true;
    }
    return A;
  }
  function SvQ(A, B, Q) {
    if (B && !Array.isArray(B)) {
      Q = B;
      B = null;
    }
    B = B ? B.slice(0) : [];
    Q = Object.assign({}, Q);
    let Z = {
      command: A,
      args: B,
      options: Q,
      file: undefined,
      original: {
        command: A,
        args: B
      }
    };
    if (Q.shell) {
      return Z;
    } else {
      return PvQ(Z);
    }
  }
  rr0.exports = SvQ;
}