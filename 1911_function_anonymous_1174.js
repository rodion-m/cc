j52 => {
  Object.defineProperty(j52, "__esModule", {
    value: true
  });
  j52.defaultEndpointResolver = undefined;
  var cU4 = Ss();
  var z50 = y3();
  var lU4 = S52();
  var pU4 = new z50.EndpointCache({
    size: 50,
    params: ["Endpoint", "Region", "UseDualStack", "UseFIPS", "UseGlobalEndpoint"]
  });
  var iU4 = (A, B = {}) => {
    return pU4.get(A, () => z50.resolveEndpoint(lU4.ruleSet, {
      endpointParams: A,
      logger: B.logger
    }));
  };
  j52.defaultEndpointResolver = iU4;
  z50.customEndpointFunctions.aws = cU4.awsEndpointFunctions;
}