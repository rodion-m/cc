class BVA {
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
  entryPath(A) {
    return X6.join(this.watchPath, X6.relative(this.watchPath, A.fullPath));
  }
  filterPath(A) {
    let {
      stats: B
    } = A;
    if (B && B.isSymbolicLink()) {
      return this.filterDir(A);
    }
    let Q = this.entryPath(A);
    return this.fsw._isntIgnored(Q, B) && this.fsw._hasReadPermissions(B);
  }
  filterDir(A) {
    return this.fsw._isntIgnored(this.entryPath(A), A.stats);
  }
}