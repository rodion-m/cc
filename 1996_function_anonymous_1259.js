JK2 => {
  Object.defineProperty(JK2, "__esModule", {
    value: true
  });
  JK2.defaultEndpointResolver = undefined;
  var Ax4 = Kr();
  var IZ0 = y3();
  var Bx4 = WK2();
  var Qx4 = new IZ0.EndpointCache({
    size: 50,
    params: ["Endpoint", "Region", "UseDualStack", "UseFIPS"]
  });
  var Zx4 = (A, B = {}) => {
    return Qx4.get(A, () => IZ0.resolveEndpoint(Bx4.ruleSet, {
      endpointParams: A,
      logger: B.logger
    }));
  };
  JK2.defaultEndpointResolver = Zx4;
  IZ0.customEndpointFunctions.aws = Ax4.awsEndpointFunctions;
}