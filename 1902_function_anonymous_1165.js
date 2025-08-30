r42 => {
  Object.defineProperty(r42, "__esModule", {
    value: true
  });
  r42.defaultEndpointResolver = undefined;
  var eD4 = Ss();
  var Q50 = y3();
  var AC4 = s42();
  var BC4 = new Q50.EndpointCache({
    size: 50,
    params: ["Endpoint", "Region", "UseDualStack", "UseFIPS"]
  });
  var QC4 = (A, B = {}) => {
    return BC4.get(A, () => Q50.resolveEndpoint(AC4.ruleSet, {
      endpointParams: A,
      logger: B.logger
    }));
  };
  r42.defaultEndpointResolver = QC4;
  Q50.customEndpointFunctions.aws = eD4.awsEndpointFunctions;
}