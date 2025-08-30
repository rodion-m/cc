B$2 => {
  Object.defineProperty(B$2, "__esModule", {
    value: true
  });
  B$2.defaultEndpointResolver = undefined;
  var vc4 = n51();
  var sG0 = y3();
  var bc4 = A$2();
  var fc4 = new sG0.EndpointCache({
    size: 50,
    params: ["Endpoint", "Region", "UseDualStack", "UseFIPS"]
  });
  var hc4 = (A, B = {}) => {
    return fc4.get(A, () => sG0.resolveEndpoint(bc4.ruleSet, {
      endpointParams: A,
      logger: B.logger
    }));
  };
  B$2.defaultEndpointResolver = hc4;
  sG0.customEndpointFunctions.aws = vc4.awsEndpointFunctions;
}