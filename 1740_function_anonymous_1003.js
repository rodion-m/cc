EcA => {
  Object.defineProperty(EcA, "__esModule", {
    value: true
  });
  EcA.defaultEndpointResolver = undefined;
  var O14 = pn();
  var KB0 = y3();
  var R14 = UcA();
  var T14 = new KB0.EndpointCache({
    size: 50,
    params: ["Endpoint", "Region", "UseDualStack", "UseFIPS"]
  });
  var P14 = (A, B = {}) => {
    return T14.get(A, () => KB0.resolveEndpoint(R14.ruleSet, {
      endpointParams: A,
      logger: B.logger
    }));
  };
  EcA.defaultEndpointResolver = P14;
  KB0.customEndpointFunctions.aws = O14.awsEndpointFunctions;
}