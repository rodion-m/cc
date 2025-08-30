Us2 => {
  Object.defineProperty(Us2, "__esModule", {
    value: true
  });
  Us2.PluggableAuthClient = Us2.ExecutableError = undefined;
  var Uw6 = zx();
  var Ew6 = qK0();
  var $w6 = Ks2();
  class MK0 extends Error {
    constructor(A, B) {
      super(`The executable failed with exit code: ${B} and error message: ${A}.`);
      this.code = B;
      Object.setPrototypeOf(this, new.target.prototype);
    }
  }
  Us2.ExecutableError = MK0;
  var ww6 = 30000;
  var Hs2 = 5000;
  var zs2 = 120000;
  var qw6 = "GOOGLE_EXTERNAL_ACCOUNT_ALLOW_EXECUTABLES";
  var Ds2 = 1;
  class Cs2 extends Uw6.BaseExternalAccountClient {
    constructor(A, B) {
      super(A, B);
      if (!A.credential_source.executable) {
        throw new Error("No valid Pluggable Auth \"credential_source\" provided.");
      }
      this.command = A.credential_source.executable.command;
      if (!this.command) {
        throw new Error("No valid Pluggable Auth \"credential_source\" provided.");
      }
      if (A.credential_source.executable.timeout_millis === undefined) {
        this.timeoutMillis = ww6;
      } else {
        this.timeoutMillis = A.credential_source.executable.timeout_millis;
        if (this.timeoutMillis < Hs2 || this.timeoutMillis > zs2) {
          throw new Error(`Timeout must be between ${Hs2} and ${zs2} milliseconds.`);
        }
      }
      this.outputFile = A.credential_source.executable.output_file;
      this.handler = new $w6.PluggableAuthHandler({
        command: this.command,
        timeoutMillis: this.timeoutMillis,
        outputFile: this.outputFile
      });
      this.credentialSourceType = "executable";
    }
    async retrieveSubjectToken() {
      if (process.env[qw6] !== "1") {
        throw new Error("Pluggable Auth executables need to be explicitly allowed to run by setting the GOOGLE_EXTERNAL_ACCOUNT_ALLOW_EXECUTABLES environment Variable to 1.");
      }
      let A = undefined;
      if (this.outputFile) {
        A = await this.handler.retrieveCachedResponse();
      }
      if (!A) {
        let B = new Map();
        B.set("GOOGLE_EXTERNAL_ACCOUNT_AUDIENCE", this.audience);
        B.set("GOOGLE_EXTERNAL_ACCOUNT_TOKEN_TYPE", this.subjectTokenType);
        B.set("GOOGLE_EXTERNAL_ACCOUNT_INTERACTIVE", "0");
        if (this.outputFile) {
          B.set("GOOGLE_EXTERNAL_ACCOUNT_OUTPUT_FILE", this.outputFile);
        }
        let Q = this.getServiceAccountEmail();
        if (Q) {
          B.set("GOOGLE_EXTERNAL_ACCOUNT_IMPERSONATED_EMAIL", Q);
        }
        A = await this.handler.retrieveResponseFromExecutable(B);
      }
      if (A.version > Ds2) {
        throw new Error(`Version of executable is not currently supported, maximum supported version is ${Ds2}.`);
      }
      if (!A.success) {
        throw new MK0(A.errorMessage, A.errorCode);
      }
      if (this.outputFile) {
        if (!A.expirationTime) {
          throw new Ew6.InvalidExpirationTimeFieldError("The executable response must contain the `expiration_time` field for successful responses when an output_file has been specified in the configuration.");
        }
      }
      if (A.isExpired()) {
        throw new Error("Executable response is expired.");
      }
      return A.subjectToken;
    }
  }
  Us2.PluggableAuthClient = Cs2;
}