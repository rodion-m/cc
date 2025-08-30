Fs2 => {
  Object.defineProperty(Fs2, "__esModule", {
    value: true
  });
  Fs2.PluggableAuthHandler = undefined;
  var Dw6 = Oj1();
  var mu = qK0();
  var Cw6 = X1("child_process");
  var NK0 = X1("fs");
  class LK0 {
    constructor(A) {
      if (!A.command) {
        throw new Error("No command provided.");
      }
      this.commandComponents = LK0.parseCommand(A.command);
      this.timeoutMillis = A.timeoutMillis;
      if (!this.timeoutMillis) {
        throw new Error("No timeoutMillis provided.");
      }
      this.outputFile = A.outputFile;
    }
    retrieveResponseFromExecutable(A) {
      return new Promise((B, Q) => {
        let Z = Cw6.spawn(this.commandComponents[0], this.commandComponents.slice(1), {
          env: {
            ...process.env,
            ...Object.fromEntries(A)
          }
        });
        let G = "";
        Z.stdout.on("data", I => {
          G += I;
        });
        Z.stderr.on("data", I => {
          G += I;
        });
        let Y = setTimeout(() => {
          Z.removeAllListeners();
          Z.kill();
          return Q(new Error("The executable failed to finish within the timeout specified."));
        }, this.timeoutMillis);
        Z.on("close", I => {
          clearTimeout(Y);
          if (I === 0) {
            try {
              let W = JSON.parse(G);
              let J = new mu.ExecutableResponse(W);
              return B(J);
            } catch (W) {
              if (W instanceof mu.ExecutableResponseError) {
                return Q(W);
              }
              return Q(new mu.ExecutableResponseError(`The executable returned an invalid response: ${G}`));
            }
          } else {
            return Q(new Dw6.ExecutableError(G, I.toString()));
          }
        });
      });
    }
    async retrieveCachedResponse() {
      if (!this.outputFile || this.outputFile.length === 0) {
        return;
      }
      let A;
      try {
        A = await NK0.promises.realpath(this.outputFile);
      } catch (Q) {
        return;
      }
      if (!(await NK0.promises.lstat(A)).isFile()) {
        return;
      }
      let B = await NK0.promises.readFile(A, {
        encoding: "utf8"
      });
      if (B === "") {
        return;
      }
      try {
        let Q = JSON.parse(B);
        if (new mu.ExecutableResponse(Q).isValid()) {
          return new mu.ExecutableResponse(Q);
        }
        return;
      } catch (Q) {
        if (Q instanceof mu.ExecutableResponseError) {
          throw Q;
        }
        throw new mu.ExecutableResponseError(`The output file contained an invalid response: ${B}`);
      }
    }
    static parseCommand(A) {
      let B = A.match(/(?:[^\s"]+|"[^"]*")+/g);
      if (!B) {
        throw new Error(`Provided command: "${A}" could not be parsed.`);
      }
      for (let Q = 0; Q < B.length; Q++) {
        if (B[Q][0] === "\"" && B[Q].slice(-1) === "\"") {
          B[Q] = B[Q].slice(1, -1);
        }
      }
      return B;
    }
  }
  Fs2.PluggableAuthHandler = LK0;
}