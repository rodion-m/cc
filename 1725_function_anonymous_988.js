luA => {
  Object.defineProperty(luA, "__esModule", {
    value: true
  });
  luA.defaultEndpointResolver = undefined;
  var Ho9 = pn();
  var u20 = y3();
  var zo9 = cuA();
  var Do9 = new u20.EndpointCache({
    size: 50,
    params: ["Endpoint", "Region", "UseDualStack", "UseFIPS"]
  });
  var Co9 = (A, B = {}) => {
    return Do9.get(A, () => u20.resolveEndpoint(zo9.ruleSet, {
      endpointParams: A,
      logger: B.logger
    }));
  };
  luA.defaultEndpointResolver = Co9;
  u20.customEndpointFunctions.aws = Ho9.awsEndpointFunctions;
}