jq2 => {
  Object.defineProperty(jq2, "__esModule", {
    value: true
  });
  jq2.fromInstanceMetadata = undefined;
  var Zn4 = FU();
  var Gn4 = bI();
  var Yn4 = A => {
    A?.logger?.debug("@smithy/credential-provider-imds", "fromInstanceMetadata");
    return async () => Gn4.fromInstanceMetadata(A)().then(B => Zn4.setCredentialFeature(B, "CREDENTIALS_IMDS", "0"));
  };
  jq2.fromInstanceMetadata = Yn4;
}