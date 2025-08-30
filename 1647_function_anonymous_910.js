OOA => {
  Object.defineProperty(OOA, "__esModule", {
    value: true
  });
  OOA.defaultEndpointResolver = undefined;
  var oP9 = Xn();
  var q10 = y3();
  var tP9 = MOA();
  var eP9 = new q10.EndpointCache({
    size: 50,
    params: ["Endpoint", "Region", "UseDualStack", "UseFIPS"]
  });
  var AS9 = (A, B = {}) => {
    return eP9.get(A, () => q10.resolveEndpoint(tP9.ruleSet, {
      endpointParams: A,
      logger: B.logger
    }));
  };
  OOA.defaultEndpointResolver = AS9;
  q10.customEndpointFunctions.aws = oP9.awsEndpointFunctions;
}