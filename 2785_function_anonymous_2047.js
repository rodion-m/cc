kOB => {
  Object.defineProperty(kOB, "__esModule", {
    value: true
  });
  kOB.createServiceClientConstructor = undefined;
  var JW5 = wY1();
  function XW5(A, B) {
    let Q = {
      export: {
        path: A,
        requestStream: false,
        responseStream: false,
        requestSerialize: Z => {
          return Z;
        },
        requestDeserialize: Z => {
          return Z;
        },
        responseSerialize: Z => {
          return Z;
        },
        responseDeserialize: Z => {
          return Z;
        }
      }
    };
    return JW5.makeGenericClientConstructor(Q, B);
  }
  kOB.createServiceClientConstructor = XW5;
}