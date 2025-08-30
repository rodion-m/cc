class OG1 {
    _rawAttributes;
    _asyncAttributesPending = false;
    _memoizedAttributes;
    static FromAttributeList(A) {
      let B = new OG1({});
      B._rawAttributes = A;
      B._asyncAttributesPending = A.filter(([Q, Z]) => Jx1.isPromiseLike(Z)).length > 0;
      return B;
    }
    constructor(A) {
      let B = A.attributes ?? {};
      this._rawAttributes = Object.entries(B).map(([Q, Z]) => {
        if (Jx1.isPromiseLike(Z)) {
          this._asyncAttributesPending = true;
        }
        return [Q, Z];
      });
    }
    get asyncAttributesPending() {
      return this._asyncAttributesPending;
    }
    async waitForAsyncAttributes() {
      if (!this.asyncAttributesPending) {
        return;
      }
      for (let A = 0; A < this._rawAttributes.length; A++) {
        let [B, Q] = this._rawAttributes[A];
        try {
          this._rawAttributes[A] = [B, Jx1.isPromiseLike(Q) ? await Q : Q];
        } catch (Z) {
          SE0.diag.debug("a resource's async attributes promise rejected: %s", Z);
          this._rawAttributes[A] = [B, undefined];
        }
      }
      this._asyncAttributesPending = false;
    }
    get attributes() {
      if (this.asyncAttributesPending) {
        SE0.diag.error("Accessing resource attributes before async attributes settled");
      }
      if (this._memoizedAttributes) {
        return this._memoizedAttributes;
      }
      let A = {};
      for (let [B, Q] of this._rawAttributes) {
        if (Jx1.isPromiseLike(Q)) {
          SE0.diag.debug(`Unsettled resource attribute ${B} skipped`);
          continue;
        }
        if (Q != null) {
          A[B] ??= Q;
        }
      }
      if (!this._asyncAttributesPending) {
        this._memoizedAttributes = A;
      }
      return A;
    }
    getRawAttributes() {
      return this._rawAttributes;
    }
    merge(A) {
      if (A == null) {
        return this;
      }
      return OG1.FromAttributeList([...A.getRawAttributes(), ...this.getRawAttributes()]);
    }
  }