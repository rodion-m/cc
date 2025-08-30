it => {
  var Zw6 = it && it.__classPrivateFieldGet || function (A, B, Q, Z) {
    if (Q === "a" && !Z) {
      throw new TypeError("Private accessor was defined without a getter");
    }
    if (typeof B === "function" ? A !== B || !Z : !B.has(A)) {
      throw new TypeError("Cannot read private member from an object whose class did not declare it");
    }
    if (Q === "m") {
      return Z;
    } else if (Q === "a") {
      return Z.call(A);
    } else if (Z) {
      return Z.value;
    } else {
      return B.get(A);
    }
  };
  var Nj1;
  var Ys2;
  Object.defineProperty(it, "__esModule", {
    value: true
  });
  it.AwsClient = undefined;
  var Gw6 = FK0();
  var Yw6 = zx();
  var Iw6 = Zs2();
  var Gs2 = Kx();
  class b31 extends Yw6.BaseExternalAccountClient {
    constructor(A, B) {
      super(A, B);
      let Q = Gs2.originalOrCamelOptions(A);
      let Z = Q.get("credential_source");
      let G = Q.get("aws_security_credentials_supplier");
      if (!Z && !G) {
        throw new Error("A credential source or AWS security credentials supplier must be specified.");
      }
      if (Z && G) {
        throw new Error("Only one of credential source or AWS security credentials supplier can be specified.");
      }
      if (G) {
        this.awsSecurityCredentialsSupplier = G;
        this.regionalCredVerificationUrl = Zw6(Nj1, Nj1, "f", Ys2);
        this.credentialSourceType = "programmatic";
      } else {
        let Y = Gs2.originalOrCamelOptions(Z);
        this.environmentId = Y.get("environment_id");
        let I = Y.get("region_url");
        let W = Y.get("url");
        let J = Y.get("imdsv2_session_token_url");
        this.awsSecurityCredentialsSupplier = new Iw6.DefaultAwsSecurityCredentialsSupplier({
          regionUrl: I,
          securityCredentialsUrl: W,
          imdsV2SessionTokenUrl: J
        });
        this.regionalCredVerificationUrl = Y.get("regional_cred_verification_url");
        this.credentialSourceType = "aws";
        this.validateEnvironmentId();
      }
      this.awsRequestSigner = null;
      this.region = "";
    }
    validateEnvironmentId() {
      var A;
      let B = (A = this.environmentId) === null || A === undefined ? undefined : A.match(/^(aws)(\d+)$/);
      if (!B || !this.regionalCredVerificationUrl) {
        throw new Error("No valid AWS \"credential_source\" provided");
      } else if (parseInt(B[2], 10) !== 1) {
        throw new Error(`aws version "${B[2]}" is not supported in the current build.`);
      }
    }
    async retrieveSubjectToken() {
      if (!this.awsRequestSigner) {
        this.region = await this.awsSecurityCredentialsSupplier.getAwsRegion(this.supplierContext);
        this.awsRequestSigner = new Gw6.AwsRequestSigner(async () => {
          return this.awsSecurityCredentialsSupplier.getAwsSecurityCredentials(this.supplierContext);
        }, this.region);
      }
      let A = await this.awsRequestSigner.getRequestOptions({
        ...Nj1.RETRY_CONFIG,
        url: this.regionalCredVerificationUrl.replace("{region}", this.region),
        method: "POST"
      });
      let B = [];
      let Q = Object.assign({
        "x-goog-cloud-target-resource": this.audience
      }, A.headers);
      for (let Z in Q) {
        B.push({
          key: Z,
          value: Q[Z]
        });
      }
      return encodeURIComponent(JSON.stringify({
        url: A.url,
        method: A.method,
        headers: B
      }));
    }
  }
  it.AwsClient = b31;
  Nj1 = b31;
  Ys2 = {
    value: "https://sts.{region}.amazonaws.com?Action=GetCallerIdentity&Version=2011-06-15"
  };
  b31.AWS_EC2_METADATA_IPV4_ADDRESS = "169.254.169.254";
  b31.AWS_EC2_METADATA_IPV6_ADDRESS = "fd00:ec2::254";
}