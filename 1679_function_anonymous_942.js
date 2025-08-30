EjA => {
  Object.defineProperty(EjA, "__esModule", {
    value: true
  });
  EjA.defaultEndpointResolver = undefined;
  var Kv9 = Xn();
  var v00 = y3();
  var Hv9 = UjA();
  var zv9 = new v00.EndpointCache({
    size: 50,
    params: ["Endpoint", "Region", "UseDualStack", "UseFIPS"]
  });
  var Dv9 = (A, B = {}) => {
    return zv9.get(A, () => v00.resolveEndpoint(Hv9.ruleSet, {
      endpointParams: A,
      logger: B.logger
    }));
  };
  EjA.defaultEndpointResolver = Dv9;
  v00.customEndpointFunctions.aws = Kv9.awsEndpointFunctions;
}