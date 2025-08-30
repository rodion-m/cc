MPA => {
  Object.defineProperty(MPA, "__esModule", {
    value: true
  });
  MPA.defaultEndpointResolver = undefined;
  var Pk9 = Xn();
  var c10 = y3();
  var Sk9 = LPA();
  var jk9 = new c10.EndpointCache({
    size: 50,
    params: ["Endpoint", "Region", "UseDualStack", "UseFIPS", "UseGlobalEndpoint"]
  });
  var yk9 = (A, B = {}) => {
    return jk9.get(A, () => c10.resolveEndpoint(Sk9.ruleSet, {
      endpointParams: A,
      logger: B.logger
    }));
  };
  MPA.defaultEndpointResolver = yk9;
  c10.customEndpointFunctions.aws = Pk9.awsEndpointFunctions;
}