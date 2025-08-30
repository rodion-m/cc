matchOne(A, B, Q = false) {
    let Z = this.options;
    if (this.isWindows) {
      let z = typeof A[0] === "string" && /^[a-z]:$/i.test(A[0]);
      let D = !z && A[0] === "" && A[1] === "" && A[2] === "?" && /^[a-z]:$/i.test(A[3]);
      let C = typeof B[0] === "string" && /^[a-z]:$/i.test(B[0]);
      let w = !C && B[0] === "" && B[1] === "" && B[2] === "?" && typeof B[3] === "string" && /^[a-z]:$/i.test(B[3]);
      let L = D ? 3 : z ? 0 : undefined;
      let N = w ? 3 : C ? 0 : undefined;
      if (typeof L === "number" && typeof N === "number") {
        let [T, M] = [A[L], B[N]];
        if (T.toLowerCase() === M.toLowerCase()) {
          B[N] = T;
          if (N > L) {
            B = B.slice(N);
          } else if (L > N) {
            A = A.slice(L);
          }
        }
      }
    }
    let {
      optimizationLevel: G = 1
    } = this.options;
    if (G >= 2) {
      A = this.levelTwoFileOptimize(A);
    }
    this.debug("matchOne", this, {
      file: A,
      pattern: B
    });
    this.debug("matchOne", A.length, B.length);
    for (var Y = 0, I = 0, W = A.length, J = B.length; Y < W && I < J; Y++, I++) {
      this.debug("matchOne loop");
      var X = B[I];
      var F = A[Y];
      this.debug(B, X, F);
      if (X === false) {
        return false;
      }
      if (X === OJ) {
        this.debug("GLOBSTAR", [B, X, F]);
        var V = Y;
        var K = I + 1;
        if (K === J) {
          this.debug("** at the end");
          for (; Y < W; Y++) {
            if (A[Y] === "." || A[Y] === ".." || !Z.dot && A[Y].charAt(0) === ".") {
              return false;
            }
          }
          return true;
        }
        while (V < W) {
          var H = A[V];
          this.debug(`
globstar while`, A, V, B, K, H);
          if (this.matchOne(A.slice(V), B.slice(K), Q)) {
            this.debug("globstar found match!", V, W, H);
            return true;
          } else {
            if (H === "." || H === ".." || !Z.dot && H.charAt(0) === ".") {
              this.debug("dot detected!", A, V, B, K);
              break;
            }
            this.debug("globstar swallow a segment, and continue");
            V++;
          }
        }
        if (Q) {
          this.debug(`
>>> no match, partial?`, A, V, B, K);
          if (V === W) {
            return true;
          }
        }
        return false;
      }
      let z;
      if (typeof X === "string") {
        z = F === X;
        this.debug("string match", X, F, z);
      } else {
        z = X.test(F);
        this.debug("pattern match", X, F, z);
      }
      if (!z) {
        return false;
      }
    }
    if (Y === W && I === J) {
      return true;
    } else if (Y === W) {
      return Q;
    } else if (I === J) {
      return Y === W - 1 && A[Y] === "";
    } else {
      throw new Error("wtf?");
    }
  }