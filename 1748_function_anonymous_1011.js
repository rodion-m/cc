jlA => {
  Object.defineProperty(jlA, "__esModule", {
    value: true
  });
  jlA.commonParams = jlA.resolveClientEndpointParameters = undefined;
  var NA4 = A => {
    return Object.assign(A, {
      useDualstackEndpoint: A.useDualstackEndpoint ?? false,
      useFipsEndpoint: A.useFipsEndpoint ?? false,
      useGlobalEndpoint: A.useGlobalEndpoint ?? false,
      defaultSigningName: "sts"
    });
  };
  jlA.resolveClientEndpointParameters = NA4;
  jlA.commonParams = {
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