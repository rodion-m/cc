_handleRead(A, B, Q, Z, G, Y, I) {
    A = QZ.join(A, "");
    I = this.fsw._throttle("readdir", A, 1000);
    if (!I) {
      return;
    }
    let W = this.fsw._getWatchedDir(Q.path);
    let J = new Set();
    let X = this.fsw._readdirp(A, {
      fileFilter: F => Q.filterPath(F),
      directoryFilter: F => Q.filterDir(F)
    });
    if (!X) {
      return;
    }
    X.on(kY9, async F => {
      if (this.fsw.closed) {
        X = undefined;
        return;
      }
      let V = F.path;
      let K = QZ.join(A, V);
      J.add(V);
      if (F.stats.isSymbolicLink() && (await this._handleSymlink(F, A, K, V))) {
        return;
      }
      if (this.fsw.closed) {
        X = undefined;
        return;
      }
      if (V === Z || !Z && !W.has(V)) {
        this.fsw._incrReadyCount();
        K = QZ.join(G, QZ.relative(G, K));
        this._addToNodeFs(K, B, Q, Y + 1);
      }
    }).on(P$.ERROR, this._boundHandleError);
    return new Promise((F, V) => {
      if (!X) {
        return V();
      }
      X.once(Ko1, () => {
        if (this.fsw.closed) {
          X = undefined;
          return;
        }
        let K = I ? I.clear() : false;
        F(undefined);
        W.getChildren().filter(H => {
          return H !== A && !J.has(H);
        }).forEach(H => {
          this.fsw._remove(A, H);
        });
        X = undefined;
        if (K) {
          this._handleRead(A, false, Q, Z, G, Y, I);
        }
      });
    });
  }