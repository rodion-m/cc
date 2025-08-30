RLB => {
  Object.defineProperty(RLB, "__esModule", {
    value: true
  });
  RLB.restrictControlPlaneStatusCode = IG5;
  var cM = d6();
  var YG5 = [cM.Status.OK, cM.Status.INVALID_ARGUMENT, cM.Status.NOT_FOUND, cM.Status.ALREADY_EXISTS, cM.Status.FAILED_PRECONDITION, cM.Status.ABORTED, cM.Status.OUT_OF_RANGE, cM.Status.DATA_LOSS];
  function IG5(A, B) {
    if (YG5.includes(A)) {
      return {
        code: cM.Status.INTERNAL,
        details: `Invalid status from control plane: ${A} ${cM.Status[A]} ${B}`
      };
    } else {
      return {
        code: A,
        details: B
      };
    }
  }
}