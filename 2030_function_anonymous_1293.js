uC2 => {
  Object.defineProperty(uC2, "__esModule", {
    value: true
  });
  uC2.commonParams = uC2.resolveClientEndpointParameters = undefined;
  var Wm4 = A => {
    return Object.assign(A, {
      useDualstackEndpoint: A.useDualstackEndpoint ?? false,
      useFipsEndpoint: A.useFipsEndpoint ?? false,
      useGlobalEndpoint: A.useGlobalEndpoint ?? false,
      defaultSigningName: "sts"
    });
  };
  uC2.resolveClientEndpointParameters = Wm4;
  uC2.commonParams = {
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