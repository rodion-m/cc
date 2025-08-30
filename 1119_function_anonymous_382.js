h1A => {
  Object.defineProperty(h1A, "__esModule", {
    value: true
  });
  h1A.popNumber = h1A.popScheduler = h1A.popResultSelector = undefined;
  var HgQ = g8();
  var zgQ = mB1();
  function ii1(A) {
    return A[A.length - 1];
  }
  function DgQ(A) {
    if (HgQ.isFunction(ii1(A))) {
      return A.pop();
    } else {
      return undefined;
    }
  }
  h1A.popResultSelector = DgQ;
  function CgQ(A) {
    if (zgQ.isScheduler(ii1(A))) {
      return A.pop();
    } else {
      return undefined;
    }
  }
  h1A.popScheduler = CgQ;
  function UgQ(A, B) {
    if (typeof ii1(A) === "number") {
      return A.pop();
    } else {
      return B;
    }
  }
  h1A.popNumber = UgQ;
}