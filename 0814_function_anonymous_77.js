Ab0 => {
  Object.defineProperty(Ab0, "__esModule", {
    value: true
  });
  Ab0.StatsigMetadataProvider = Ab0.SDK_VERSION = undefined;
  Ab0.SDK_VERSION = "3.12.1";
  var qd1 = {
    sdkVersion: Ab0.SDK_VERSION,
    sdkType: "js-mono"
  };
  Ab0.StatsigMetadataProvider = {
    get: () => qd1,
    add: A => {
      qd1 = Object.assign(Object.assign({}, qd1), A);
    }
  };
}