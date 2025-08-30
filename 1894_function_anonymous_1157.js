b92 => {
  Object.defineProperty(b92, "__esModule", {
    value: true
  });
  b92.defaultEndpointResolver = undefined;
  var kz4 = Ss();
  var a60 = y3();
  var _z4 = v92();
  var xz4 = new a60.EndpointCache({
    size: 50,
    params: ["Endpoint", "Region", "UseDualStack", "UseFIPS"]
  });
  var vz4 = (A, B = {}) => {
    return xz4.get(A, () => a60.resolveEndpoint(_z4.ruleSet, {
      endpointParams: A,
      logger: B.logger
    }));
  };
  b92.defaultEndpointResolver = vz4;
  a60.customEndpointFunctions.aws = kz4.awsEndpointFunctions;
}