nVB => {
  Object.defineProperty(nVB, "__esModule", {
    value: true
  });
  nVB.detectResources = undefined;
  var xE0 = F9();
  var _E0 = kE0();
  var g15 = (A = {}) => {
    let B = (A.detectors || []).map(Q => {
      try {
        let Z = _E0.resourceFromDetectedResource(Q.detect(A));
        xE0.diag.debug(`${Q.constructor.name} found resource.`, Z);
        return Z;
      } catch (Z) {
        xE0.diag.debug(`${Q.constructor.name} failed: ${Z.message}`);
        return _E0.emptyResource();
      }
    });
    u15(B);
    return B.reduce((Q, Z) => Q.merge(Z), _E0.emptyResource());
  };
  nVB.detectResources = g15;
  var u15 = A => {
    A.forEach(B => {
      if (Object.keys(B.attributes).length > 0) {
        let Q = JSON.stringify(B.attributes, null, 4);
        xE0.diag.verbose(Q);
      }
    });
  };
}