na2 => {
  Object.defineProperty(na2, "__esModule", {
    value: true
  });
  na2.IdentityPoolClient = undefined;
  var o$6 = zx();
  var WK0 = Kx();
  var t$6 = da2();
  var e$6 = ia2();
  class JK0 extends o$6.BaseExternalAccountClient {
    constructor(A, B) {
      super(A, B);
      let Q = WK0.originalOrCamelOptions(A);
      let Z = Q.get("credential_source");
      let G = Q.get("subject_token_supplier");
      if (!Z && !G) {
        throw new Error("A credential source or subject token supplier must be specified.");
      }
      if (Z && G) {
        throw new Error("Only one of credential source or subject token supplier can be specified.");
      }
      if (G) {
        this.subjectTokenSupplier = G;
        this.credentialSourceType = "programmatic";
      } else {
        let Y = WK0.originalOrCamelOptions(Z);
        let I = WK0.originalOrCamelOptions(Y.get("format"));
        let W = I.get("type") || "text";
        let J = I.get("subject_token_field_name");
        if (W !== "json" && W !== "text") {
          throw new Error(`Invalid credential_source format "${W}"`);
        }
        if (W === "json" && !J) {
          throw new Error("Missing subject_token_field_name for JSON credential_source format");
        }
        let X = Y.get("file");
        let F = Y.get("url");
        let V = Y.get("headers");
        if (X && F) {
          throw new Error("No valid Identity Pool \"credential_source\" provided, must be either file or url.");
        } else if (X && !F) {
          this.credentialSourceType = "file";
          this.subjectTokenSupplier = new t$6.FileSubjectTokenSupplier({
            filePath: X,
            formatType: W,
            subjectTokenFieldName: J
          });
        } else if (!X && F) {
          this.credentialSourceType = "url";
          this.subjectTokenSupplier = new e$6.UrlSubjectTokenSupplier({
            url: F,
            formatType: W,
            subjectTokenFieldName: J,
            headers: V,
            additionalGaxiosOptions: JK0.RETRY_CONFIG
          });
        } else {
          throw new Error("No valid Identity Pool \"credential_source\" provided, must be either file or url.");
        }
      }
    }
    async retrieveSubjectToken() {
      return this.subjectTokenSupplier.getSubjectToken(this.supplierContext);
    }
  }
  na2.IdentityPoolClient = JK0;
}