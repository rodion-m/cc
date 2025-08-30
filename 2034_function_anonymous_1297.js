$U2 => {
  Object.defineProperty($U2, "__esModule", {
    value: true
  });
  $U2.defaultEndpointResolver = undefined;
  var Nm4 = n51();
  var XG0 = y3();
  var Lm4 = EU2();
  var Mm4 = new XG0.EndpointCache({
    size: 50,
    params: ["Endpoint", "Region", "UseDualStack", "UseFIPS", "UseGlobalEndpoint"]
  });
  var Om4 = (A, B = {}) => {
    return Mm4.get(A, () => XG0.resolveEndpoint(Lm4.ruleSet, {
      endpointParams: A,
      logger: B.logger
    }));
  };
  $U2.defaultEndpointResolver = Om4;
  XG0.customEndpointFunctions.aws = Nm4.awsEndpointFunctions;
}