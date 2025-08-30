vv0 => {
  Object.defineProperty(vv0, "__esModule", {
    value: true
  });
  vv0.NetworkParam = vv0.NetworkDefault = vv0.Endpoint = undefined;
  vv0.Endpoint = {
    _initialize: "initialize",
    _rgstr: "rgstr",
    _download_config_specs: "download_config_specs"
  };
  vv0.NetworkDefault = {
    [vv0.Endpoint._rgstr]: "https://prodregistryv2.org/v1",
    [vv0.Endpoint._initialize]: "https://featureassets.org/v1",
    [vv0.Endpoint._download_config_specs]: "https://api.statsigcdn.com/v1"
  };
  vv0.NetworkParam = {
    EventCount: "ec",
    SdkKey: "k",
    SdkType: "st",
    SdkVersion: "sv",
    Time: "t",
    SessionID: "sid",
    StatsigEncoded: "se",
    IsGzipped: "gz"
  };
}