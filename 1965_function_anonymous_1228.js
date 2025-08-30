$W2 => {
  Object.defineProperty($W2, "__esModule", {
    value: true
  });
  $W2.defaultEndpointResolver = undefined;
  var YP4 = Kr();
  var n70 = y3();
  var IP4 = EW2();
  var WP4 = new n70.EndpointCache({
    size: 50,
    params: ["Endpoint", "Region", "UseDualStack", "UseFIPS"]
  });
  var JP4 = (A, B = {}) => {
    return WP4.get(A, () => n70.resolveEndpoint(IP4.ruleSet, {
      endpointParams: A,
      logger: B.logger
    }));
  };
  $W2.defaultEndpointResolver = JP4;
  n70.customEndpointFunctions.aws = YP4.awsEndpointFunctions;
}