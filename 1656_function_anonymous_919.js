pRA => {
  Object.defineProperty(pRA, "__esModule", {
    value: true
  });
  pRA.defaultEndpointResolver = undefined;
  var hj9 = Xn();
  var j10 = y3();
  var gj9 = lRA();
  var uj9 = new j10.EndpointCache({
    size: 50,
    params: ["Endpoint", "Region", "UseDualStack", "UseFIPS"]
  });
  var mj9 = (A, B = {}) => {
    return uj9.get(A, () => j10.resolveEndpoint(gj9.ruleSet, {
      endpointParams: A,
      logger: B.logger
    }));
  };
  pRA.defaultEndpointResolver = mj9;
  j10.customEndpointFunctions.aws = hj9.awsEndpointFunctions;
}