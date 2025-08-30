mX2 => {
  Object.defineProperty(mX2, "__esModule", {
    value: true
  });
  mX2.commonParams = mX2.resolveClientEndpointParameters = undefined;
  var Hy4 = A => {
    return Object.assign(A, {
      useDualstackEndpoint: A.useDualstackEndpoint ?? false,
      useFipsEndpoint: A.useFipsEndpoint ?? false,
      useGlobalEndpoint: A.useGlobalEndpoint ?? false,
      defaultSigningName: "sts"
    });
  };
  mX2.resolveClientEndpointParameters = Hy4;
  mX2.commonParams = {
    UseGlobalEndpoint: {
      type: "builtInParams",
      name: "useGlobalEndpoint"
    },
    UseFIPS: {
      type: "builtInParams",
      name: "useFipsEndpoint"
    },
    Endpoint: {
      type: "builtInParams",
      name: "endpoint"
    },
    Region: {
      type: "builtInParams",
      name: "region"
    },
    UseDualStack: {
      type: "builtInParams",
      name: "useDualstackEndpoint"
    }
  };
}