k72 => {
  Object.defineProperty(k72, "__esModule", {
    value: true
  });
  k72.defaultEndpointResolver = undefined;
  var Tw4 = Ss();
  var J80 = y3();
  var Pw4 = y72();
  var Sw4 = new J80.EndpointCache({
    size: 50,
    params: ["Endpoint", "Region", "UseDualStack", "UseFIPS", "UseGlobalEndpoint"]
  });
  var jw4 = (A, B = {}) => {
    return Sw4.get(A, () => J80.resolveEndpoint(Pw4.ruleSet, {
      endpointParams: A,
      logger: B.logger
    }));
  };
  k72.defaultEndpointResolver = jw4;
  J80.customEndpointFunctions.aws = Tw4.awsEndpointFunctions;
}