KzB => {
  Object.defineProperty(KzB, "__esModule", {
    value: true
  });
  KzB.createDenyListAttributesProcessor = KzB.createAllowListAttributesProcessor = KzB.createMultiAttributesProcessor = KzB.createNoopAttributesProcessor = undefined;
  class JzB {
    process(A, B) {
      return A;
    }
  }
  class XzB {
    _processors;
    constructor(A) {
      this._processors = A;
    }
    process(A, B) {
      let Q = A;
      for (let Z of this._processors) {
        Q = Z.process(Q, B);
      }
      return Q;
    }
  }
  class FzB {
    _allowedAttributeNames;
    constructor(A) {
      this._allowedAttributeNames = A;
    }
    process(A, B) {
      let Q = {};
      Object.keys(A).filter(Z => this._allowedAttributeNames.includes(Z)).forEach(Z => Q[Z] = A[Z]);
      return Q;
    }
  }
  class VzB {
    _deniedAttributeNames;
    constructor(A) {
      this._deniedAttributeNames = A;
    }
    process(A, B) {
      let Q = {};
      Object.keys(A).filter(Z => !this._deniedAttributeNames.includes(Z)).forEach(Z => Q[Z] = A[Z]);
      return Q;
    }
  }
  function $A5() {
    return LA5;
  }
  KzB.createNoopAttributesProcessor = $A5;
  function wA5(A) {
    return new XzB(A);
  }
  KzB.createMultiAttributesProcessor = wA5;
  function qA5(A) {
    return new FzB(A);
  }
  KzB.createAllowListAttributesProcessor = qA5;
  function NA5(A) {
    return new VzB(A);
  }
  KzB.createDenyListAttributesProcessor = NA5;
  var LA5 = new JzB();
}