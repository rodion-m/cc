AN2 => {
  Object.defineProperty(AN2, "__esModule", {
    value: true
  });
  AN2.fromTemporaryCredentials = undefined;
  var Sn4 = $4();
  var jn4 = IZ();
  var yn4 = DY0();
  var kn4 = eq2();
  var _n4 = A => {
    return kn4.fromTemporaryCredentials(A, yn4.fromNodeProviderChain, async ({
      profile: B = process.env.AWS_PROFILE
    }) => jn4.loadConfig({
      environmentVariableSelector: Q => Q.AWS_REGION,
      configFileSelector: Q => {
        return Q.region;
      },
      default: () => {
        return;
      }
    }, {
      ...Sn4.NODE_REGION_CONFIG_FILE_OPTIONS,
      profile: B
    })());
  };
  AN2.fromTemporaryCredentials = _n4;
}