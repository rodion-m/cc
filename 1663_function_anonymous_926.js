tTA => {
  Object.defineProperty(tTA, "__esModule", {
    value: true
  });
  tTA.commonParams = tTA.resolveClientEndpointParameters = undefined;
  var Ok9 = A => {
    return Object.assign(A, {
      useDualstackEndpoint: A.useDualstackEndpoint ?? false,
      useFipsEndpoint: A.useFipsEndpoint ?? false,
      useGlobalEndpoint: A.useGlobalEndpoint ?? false,
      defaultSigningName: "sts"
    });
  };
  tTA.resolveClientEndpointParameters = Ok9;
  tTA.commonParams = {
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