vm2 => {
  Object.defineProperty(vm2, "__esModule", {
    value: true
  });
  vm2.defaultEndpointResolver = undefined;
  var jJ6 = pn();
  var AF0 = y3();
  var yJ6 = xm2();
  var kJ6 = new AF0.EndpointCache({
    size: 50,
    params: ["Endpoint", "Region", "UseDualStack", "UseFIPS"]
  });
  var _J6 = (A, B = {}) => {
    return kJ6.get(A, () => AF0.resolveEndpoint(yJ6.ruleSet, {
      endpointParams: A,
      logger: B.logger
    }));
  };
  vm2.defaultEndpointResolver = _J6;
  AF0.customEndpointFunctions.aws = jJ6.awsEndpointFunctions;
}