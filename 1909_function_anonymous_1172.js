G52 => {
  Object.defineProperty(G52, "__esModule", {
    value: true
  });
  G52.commonParams = G52.resolveClientEndpointParameters = undefined;
  var uU4 = A => {
    return Object.assign(A, {
      useDualstackEndpoint: A.useDualstackEndpoint ?? false,
      useFipsEndpoint: A.useFipsEndpoint ?? false,
      useGlobalEndpoint: A.useGlobalEndpoint ?? false,
      defaultSigningName: "sts"
    });
  };
  G52.resolveClientEndpointParameters = uU4;
  G52.commonParams = {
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