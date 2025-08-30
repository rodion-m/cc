tqA => {
  Object.defineProperty(tqA, "__esModule", {
    value: true
  });
  tqA.getEndpointFromConfig = undefined;
  var aN9 = IZ();
  var sN9 = oqA();
  var rN9 = async A => aN9.loadConfig(sN9.getEndpointUrlConfig(A ?? ""))();
  tqA.getEndpointFromConfig = rN9;
}