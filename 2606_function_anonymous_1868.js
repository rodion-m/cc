gHB => {
  Object.defineProperty(gHB, "__esModule", {
    value: true
  });
  gHB.MetricStorageRegistry = undefined;
  var KA5 = TG1();
  var hHB = F9();
  var zx1 = fHB();
  class lE0 {
    _sharedRegistry = new Map();
    _perCollectorRegistry = new Map();
    static create() {
      return new lE0();
    }
    getStorages(A) {
      let B = [];
      for (let Z of this._sharedRegistry.values()) {
        B = B.concat(Z);
      }
      let Q = this._perCollectorRegistry.get(A);
      if (Q != null) {
        for (let Z of Q.values()) {
          B = B.concat(Z);
        }
      }
      return B;
    }
    register(A) {
      this._registerStorage(A, this._sharedRegistry);
    }
    registerForCollector(A, B) {
      let Q = this._perCollectorRegistry.get(A);
      if (Q == null) {
        Q = new Map();
        this._perCollectorRegistry.set(A, Q);
      }
      this._registerStorage(B, Q);
    }
    findOrUpdateCompatibleStorage(A) {
      let B = this._sharedRegistry.get(A.name);
      if (B === undefined) {
        return null;
      }
      return this._findOrUpdateCompatibleStorage(A, B);
    }
    findOrUpdateCompatibleCollectorStorage(A, B) {
      let Q = this._perCollectorRegistry.get(A);
      if (Q === undefined) {
        return null;
      }
      let Z = Q.get(B.name);
      if (Z === undefined) {
        return null;
      }
      return this._findOrUpdateCompatibleStorage(B, Z);
    }
    _registerStorage(A, B) {
      let Q = A.getInstrumentDescriptor();
      let Z = B.get(Q.name);
      if (Z === undefined) {
        B.set(Q.name, [A]);
        return;
      }
      Z.push(A);
    }
    _findOrUpdateCompatibleStorage(A, B) {
      let Q = null;
      for (let Z of B) {
        let G = Z.getInstrumentDescriptor();
        if (KA5.isDescriptorCompatibleWith(G, A)) {
          if (G.description !== A.description) {
            if (A.description.length > G.description.length) {
              Z.updateDescription(A.description);
            }
            hHB.diag.warn("A view or instrument with the name ", A.name, ` has already been registered, but has a different description and is incompatible with another registered view.
`, `Details:
`, zx1.getIncompatibilityDetails(G, A), `The longer description will be used.
To resolve the conflict:`, zx1.getConflictResolutionRecipe(G, A));
          }
          Q = Z;
        } else {
          hHB.diag.warn("A view or instrument with the name ", A.name, ` has already been registered and is incompatible with another registered view.
`, `Details:
`, zx1.getIncompatibilityDetails(G, A), `To resolve the conflict:
`, zx1.getConflictResolutionRecipe(G, A));
        }
      }
      return Q;
    }
  }
  gHB.MetricStorageRegistry = lE0;
}