_J2 => {
  Object.defineProperty(_J2, "__esModule", {
    value: true
  });
  _J2.defaultEndpointResolver = undefined;
  var RS4 = Kr();
  var B30 = y3();
  var TS4 = kJ2();
  var PS4 = new B30.EndpointCache({
    size: 50,
    params: ["Endpoint", "Region", "UseDualStack", "UseFIPS"]
  });
  var SS4 = (A, B = {}) => {
    return PS4.get(A, () => B30.resolveEndpoint(TS4.ruleSet, {
      endpointParams: A,
      logger: B.logger
    }));
  };
  _J2.defaultEndpointResolver = SS4;
  B30.customEndpointFunctions.aws = RS4.awsEndpointFunctions;
}