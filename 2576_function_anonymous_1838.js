pVB => {
  Object.defineProperty(pVB, "__esModule", {
    value: true
  });
  pVB.defaultResource = pVB.emptyResource = pVB.resourceFromDetectedResource = pVB.resourceFromAttributes = undefined;
  var SE0 = F9();
  var jE0 = g7();
  var ym = lP();
  var k15 = PE0();
  var Jx1 = lVB();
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
  function yE0(A) {
    return OG1.FromAttributeList(Object.entries(A));
  }
  pVB.resourceFromAttributes = yE0;
  function _15(A) {
    return new OG1(A);
  }
  pVB.resourceFromDetectedResource = _15;
  function x15() {
    return yE0({});
  }
  pVB.emptyResource = x15;
  function v15() {
    return yE0({
      [ym.ATTR_SERVICE_NAME]: k15.defaultServiceName(),
      [ym.ATTR_TELEMETRY_SDK_LANGUAGE]: jE0.SDK_INFO[ym.ATTR_TELEMETRY_SDK_LANGUAGE],
      [ym.ATTR_TELEMETRY_SDK_NAME]: jE0.SDK_INFO[ym.ATTR_TELEMETRY_SDK_NAME],
      [ym.ATTR_TELEMETRY_SDK_VERSION]: jE0.SDK_INFO[ym.ATTR_TELEMETRY_SDK_VERSION]
    });
  }
  pVB.defaultResource = v15;
}