Xw2 => {
  Object.defineProperty(Xw2, "__esModule", {
    value: true
  });
  Xw2.defaultEndpointResolver = undefined;
  var ll4 = n51();
  var QY0 = y3();
  var pl4 = Jw2();
  var il4 = new QY0.EndpointCache({
    size: 50,
    params: ["Endpoint", "Region", "UseDualStack", "UseFIPS"]
  });
  var nl4 = (A, B = {}) => {
    return il4.get(A, () => QY0.resolveEndpoint(pl4.ruleSet, {
      endpointParams: A,
      logger: B.logger
    }));
  };
  Xw2.defaultEndpointResolver = nl4;
  QY0.customEndpointFunctions.aws = ll4.awsEndpointFunctions;
}