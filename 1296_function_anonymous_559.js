Gz => {
  var __dirname = "/home/runner/code/tmp/claude-cli-external-build-2225/node_modules/spawn-rx/lib/src";
  var IC = Gz && Gz.__assign || function () {
    IC = Object.assign || function (A) {
      var B;
      for (var Q = 1, Z = arguments.length; Q < Z; Q++) {
        B = arguments[Q];
        for (var G in B) {
          if (Object.prototype.hasOwnProperty.call(B, G)) {
            A[G] = B[G];
          }
        }
      }
      return A;
    };
    return IC.apply(this, arguments);
  };
  var uA9 = Gz && Gz.__rest || function (A, B) {
    var Q = {};
    for (var Z in A) {
      if (Object.prototype.hasOwnProperty.call(A, Z) && B.indexOf(Z) < 0) {
        Q[Z] = A[Z];
      }
    }
    if (A != null && typeof Object.getOwnPropertySymbols === "function") {
      for (var G = 0, Z = Object.getOwnPropertySymbols(A); G < Z.length; G++) {
        if (B.indexOf(Z[G]) < 0 && Object.prototype.propertyIsEnumerable.call(A, Z[G])) {
          Q[Z[G]] = A[Z[G]];
        }
      }
    }
    return Q;
  };
  var mA9 = Gz && Gz.__spreadArray || function (A, B, Q) {
    if (Q || arguments.length === 2) {
      for (var Z = 0, G = B.length, Y; Z < G; Z++) {
        if (Y || !(Z in B)) {
          if (!Y) {
            Y = Array.prototype.slice.call(B, 0, Z);
          }
          Y[Z] = B[Z];
        }
      }
    }
    return A.concat(Y || Array.prototype.slice.call(B));
  };
  Object.defineProperty(Gz, "__esModule", {
    value: true
  });
  Gz.findActualExecutable = XH1;
  Gz.spawnDetached = oa1;
  Gz.spawn = rB1;
  Gz.spawnDetachedPromise = pA9;
  Gz.spawnPromise = iA9;
  var aB1 = X1("path");
  var dA9 = X1("net");
  var sB1 = X1("fs");
  var Cy = X6A();
  var C6A = D6A();
  var cA9 = X1("child_process");
  var lA9 = K21();
  var $6A = process.platform === "win32";
  var lp = lA9.default("spawn-rx");
  function U6A(A) {
    try {
      return sB1.statSync(A);
    } catch (B) {
      return null;
    }
  }
  function E6A(A) {
    if (A.match(/[\\/]/)) {
      lp("Path has slash in directory, bailing");
      return A;
    }
    var B = aB1.join(".", A);
    if (U6A(B)) {
      lp(`Found executable in currect directory: ${B}`);
      return sB1.realpathSync(B);
    }
    var Q = process.env.PATH.split($6A ? ";" : ":");
    for (var Z = 0, G = Q; Z < G.length; Z++) {
      var Y = G[Z];
      var I = aB1.join(Y, A);
      if (U6A(I)) {
        return sB1.realpathSync(I);
      }
    }
    lp("Failed to find executable anywhere in path");
    return A;
  }
  function XH1(A, B) {
    if (process.platform !== "win32") {
      return {
        cmd: E6A(A),
        args: B
      };
    }
    if (!sB1.existsSync(A)) {
      var Q = [".exe", ".bat", ".cmd", ".ps1"];
      for (var Z = 0, G = Q; Z < G.length; Z++) {
        var Y = G[Z];
        var I = E6A(`${A}${Y}`);
        if (sB1.existsSync(I)) {
          return XH1(I, B);
        }
      }
    }
    if (A.match(/\.ps1$/i)) {
      var W = aB1.join(process.env.SYSTEMROOT, "System32", "WindowsPowerShell", "v1.0", "PowerShell.exe");
      var J = ["-ExecutionPolicy", "Unrestricted", "-NoLogo", "-NonInteractive", "-File", A];
      return {
        cmd: W,
        args: J.concat(B)
      };
    }
    if (A.match(/\.(bat|cmd)$/i)) {
      var W = aB1.join(process.env.SYSTEMROOT, "System32", "cmd.exe");
      var X = mA9(["/C", A], B, true);
      return {
        cmd: W,
        args: X
      };
    }
    if (A.match(/\.(js)$/i)) {
      var W = process.execPath;
      var F = [A];
      return {
        cmd: W,
        args: F.concat(B)
      };
    }
    return {
      cmd: A,
      args: B
    };
  }
  function oa1(A, B, Q) {
    var Z = XH1(A, B ?? []);
    var G = Z.cmd;
    var Y = Z.args;
    if (!$6A) {
      return rB1(G, Y, Object.assign({}, Q || {}, {
        detached: true
      }));
    }
    var I = [G].concat(Y);
    var W = aB1.join(__dirname, "..", "..", "vendor", "jobber", "Jobber.exe");
    var J = IC(IC({}, Q ?? {}), {
      detached: true,
      jobber: true
    });
    lp(`spawnDetached: ${W}, ${I}`);
    return rB1(W, I, J);
  }
  function rB1(A, B, Q) {
    Q = Q ?? {};
    var Z = new Cy.Observable(function (G) {
      var {
        stdin: Y,
        jobber: I,
        split: W,
        encoding: J
      } = Q;
      var X = uA9(Q, ["stdin", "jobber", "split", "encoding"]);
      var F = XH1(A, B);
      var V = F.cmd;
      var K = F.args;
      lp(`spawning process: ${V} ${K.join()}, ${JSON.stringify(X)}`);
      var H = cA9.spawn(V, K, X);
      function z(N) {
        return function (T) {
          if (T.length < 1) {
            return;
          }
          if (Q.echoOutput) {
            (N === "stdout" ? process.stdout : process.stderr).write(T);
          }
          var M = "<< String sent back was too long >>";
          try {
            if (typeof T === "string") {
              M = T.toString();
            } else {
              M = T.toString(J || "utf8");
            }
          } catch (P) {
            M = `<< Lost chunk of process output for ${A} - length was ${T.length}>>`;
          }
          G.next({
            source: N,
            text: M
          });
        };
      }
      var D = new Cy.Subscription();
      if (Q.stdin) {
        if (H.stdin) {
          D.add(Q.stdin.subscribe({
            next: function (N) {
              return H.stdin.write(N);
            },
            error: G.error.bind(G),
            complete: function () {
              return H.stdin.end();
            }
          }));
        } else {
          G.error(new Error("opts.stdio conflicts with provided spawn opts.stdin observable, 'pipe' is required"));
        }
      }
      var C = null;
      var w = null;
      var L = false;
      if (H.stdout) {
        w = new Cy.AsyncSubject();
        H.stdout.on("data", z("stdout"));
        H.stdout.on("close", function () {
          w.next(true);
          w.complete();
        });
      } else {
        w = Cy.of(true);
      }
      if (H.stderr) {
        C = new Cy.AsyncSubject();
        H.stderr.on("data", z("stderr"));
        H.stderr.on("close", function () {
          C.next(true);
          C.complete();
        });
      } else {
        C = Cy.of(true);
      }
      H.on("error", function (N) {
        L = true;
        G.error(N);
      });
      H.on("close", function (N) {
        L = true;
        var T = Cy.merge(w, C).pipe(C6A.reduce(function (M) {
          return M;
        }, true));
        if (N === 0) {
          T.subscribe(function () {
            return G.complete();
          });
        } else {
          T.subscribe(function () {
            var M = new Error(`Failed with exit code: ${N}`);
            M.exitCode = N;
            M.code = N;
            G.error(M);
          });
        }
      });
      D.add(new Cy.Subscription(function () {
        if (L) {
          return;
        }
        lp(`Killing process: ${V} ${K.join()}`);
        if (Q.jobber) {
          dA9.connect(`\\\\.\\pipe\\jobber-${H.pid}`);
          setTimeout(function () {
            return H.kill();
          }, 5000);
        } else {
          H.kill();
        }
      }));
      return D;
    });
    if (Q.split) {
      return Z;
    } else {
      return Z.pipe(C6A.map(function (G) {
        return G?.text;
      }));
    }
  }
  function w6A(A) {
    return new Promise(function (B, Q) {
      var Z = "";
      A.subscribe({
        next: function (G) {
          return Z += G;
        },
        error: function (G) {
          var Y = new Error(`${Z}
${G.message}`);
          if ("exitCode" in G) {
            Y.exitCode = G.exitCode;
            Y.code = G.exitCode;
          }
          Q(Y);
        },
        complete: function () {
          return B(Z);
        }
      });
    });
  }
  function q6A(A) {
    return new Promise(function (B, Q) {
      var Z = "";
      var G = "";
      A.subscribe({
        next: function (Y) {
          if (Y.source === "stdout") {
            return Z += Y.text;
          } else {
            return G += Y.text;
          }
        },
        error: function (Y) {
          var I = new Error(`${Z}
${Y.message}`);
          if ("exitCode" in Y) {
            I.exitCode = Y.exitCode;
            I.code = Y.exitCode;
            I.stdout = Z;
            I.stderr = G;
          }
          Q(I);
        },
        complete: function () {
          return B([Z, G]);
        }
      });
    });
  }
  function pA9(A, B, Q) {
    if (Q?.split) {
      return q6A(oa1(A, B, IC(IC({}, Q ?? {}), {
        split: true
      })));
    } else {
      return w6A(oa1(A, B, IC(IC({}, Q ?? {}), {
        split: false
      })));
    }
  }
  function iA9(A, B, Q) {
    if (Q?.split) {
      return q6A(rB1(A, B, IC(IC({}, Q ?? {}), {
        split: true
      })));
    } else {
      return w6A(rB1(A, B, IC(IC({}, Q ?? {}), {
        split: false
      })));
    }
  }
}