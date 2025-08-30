kf0 => {
  Object.defineProperty(kf0, "__esModule", {
    value: true
  });
  kf0.UPDATE_DETAIL_ERROR_MESSAGES = kf0.createUpdateDetails = undefined;
  var F5Q = (A, B, Q, Z, G, Y) => {
    return {
      duration: Q,
      source: B,
      success: A,
      error: Z,
      sourceUrl: G,
      warnings: Y
    };
  };
  kf0.createUpdateDetails = F5Q;
  kf0.UPDATE_DETAIL_ERROR_MESSAGES = {
    NO_NETWORK_DATA: "No data was returned from the network. This may be due to a network timeout if a timeout value was specified in the options or ad blocker error."
  };
}