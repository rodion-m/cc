QpA => {
  Object.defineProperty(QpA, "__esModule", {
    value: true
  });
  QpA.defaultEndpointResolver = undefined;
  var OA4 = pn();
  var MB0 = y3();
  var RA4 = BpA();
  var TA4 = new MB0.EndpointCache({
    size: 50,
    params: ["Endpoint", "Region", "UseDualStack", "UseFIPS", "UseGlobalEndpoint"]
  });
  var PA4 = (A, B = {}) => {
    return TA4.get(A, () => MB0.resolveEndpoint(RA4.ruleSet, {
      endpointParams: A,
      logger: B.logger
    }));
  };
  QpA.defaultEndpointResolver = PA4;
  MB0.customEndpointFunctions.aws = OA4.awsEndpointFunctions;
}