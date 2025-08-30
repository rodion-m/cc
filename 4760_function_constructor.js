constructor(A, B, Q) {
    this.fsw = Q;
    let Z = A;
    this.path = A = A.replace(eY9, "");
    this.watchPath = Z;
    this.fullWatchPath = X6.resolve(Z);
    this.dirParts = [];
    this.dirParts.forEach(G => {
      if (G.length > 1) {
        G.pop();
      }
    });
    this.followSymlinks = B;
    this.statMethod = B ? YI9 : II9;
  }