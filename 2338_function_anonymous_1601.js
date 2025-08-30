la2 => {
  Object.defineProperty(la2, "__esModule", {
    value: true
  });
  la2.UrlSubjectTokenSupplier = undefined;
  class ca2 {
    constructor(A) {
      this.url = A.url;
      this.formatType = A.formatType;
      this.subjectTokenFieldName = A.subjectTokenFieldName;
      this.headers = A.headers;
      this.additionalGaxiosOptions = A.additionalGaxiosOptions;
    }
    async getSubjectToken(A) {
      let B = {
        ...this.additionalGaxiosOptions,
        url: this.url,
        method: "GET",
        headers: this.headers,
        responseType: this.formatType
      };
      let Q;
      if (this.formatType === "text") {
        Q = (await A.transporter.request(B)).data;
      } else if (this.formatType === "json" && this.subjectTokenFieldName) {
        Q = (await A.transporter.request(B)).data[this.subjectTokenFieldName];
      }
      if (!Q) {
        throw new Error("Unable to parse the subject_token from the credential_source URL");
      }
      return Q;
    }
  }
  la2.UrlSubjectTokenSupplier = ca2;
}