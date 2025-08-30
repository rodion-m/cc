YOB => {
  Object.defineProperty(YOB, "__esModule", {
    value: true
  });
  YOB.setup = YI5;
  var GI5 = yM();
  class GOB {
    constructor(A, B, Q) {
      this.listener = B;
      this.hasReturnedResult = false;
      this.endpoints = [];
      let Z;
      if (A.authority === "") {
        Z = "/" + A.path;
      } else {
        Z = A.path;
      }
      this.endpoints = [{
        addresses: [{
          path: Z
        }]
      }];
    }
    updateResolution() {
      if (!this.hasReturnedResult) {
        this.hasReturnedResult = true;
        process.nextTick(this.listener.onSuccessfulResolution, this.endpoints, null, null, null, {});
      }
    }
    destroy() {
      this.hasReturnedResult = false;
    }
    static getDefaultAuthority(A) {
      return "localhost";
    }
  }
  function YI5() {
    GI5.registerResolver("unix", GOB);
  }
}