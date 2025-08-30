HF2 => {
  Object.defineProperty(HF2, "__esModule", {
    value: true
  });
  HF2.defaultEndpointResolver = undefined;
  var Cy4 = Kr();
  var H30 = y3();
  var Uy4 = KF2();
  var Ey4 = new H30.EndpointCache({
    size: 50,
    params: ["Endpoint", "Region", "UseDualStack", "UseFIPS", "UseGlobalEndpoint"]
  });
  var $y4 = (A, B = {}) => {
    return Ey4.get(A, () => H30.resolveEndpoint(Uy4.ruleSet, {
      endpointParams: A,
      logger: B.logger
    }));
  };
  HF2.defaultEndpointResolver = $y4;
  H30.customEndpointFunctions.aws = Cy4.awsEndpointFunctions;
}