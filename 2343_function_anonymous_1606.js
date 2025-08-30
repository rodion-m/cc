Js2 => {
  Object.defineProperty(Js2, "__esModule", {
    value: true
  });
  Js2.InvalidSubjectTokenError = Js2.InvalidMessageFieldError = Js2.InvalidCodeFieldError = Js2.InvalidTokenTypeFieldError = Js2.InvalidExpirationTimeFieldError = Js2.InvalidSuccessFieldError = Js2.InvalidVersionFieldError = Js2.ExecutableResponseError = Js2.ExecutableResponse = undefined;
  var Lj1 = "urn:ietf:params:oauth:token-type:saml2";
  var zK0 = "urn:ietf:params:oauth:token-type:id_token";
  var DK0 = "urn:ietf:params:oauth:token-type:jwt";
  class Is2 {
    constructor(A) {
      if (!A.version) {
        throw new CK0("Executable response must contain a 'version' field.");
      }
      if (A.success === undefined) {
        throw new UK0("Executable response must contain a 'success' field.");
      }
      this.version = A.version;
      this.success = A.success;
      if (this.success) {
        this.expirationTime = A.expiration_time;
        this.tokenType = A.token_type;
        if (this.tokenType !== Lj1 && this.tokenType !== zK0 && this.tokenType !== DK0) {
          throw new EK0(`Executable response must contain a 'token_type' field when successful and it must be one of ${zK0}, ${DK0}, or ${Lj1}.`);
        }
        if (this.tokenType === Lj1) {
          if (!A.saml_response) {
            throw new Mj1(`Executable response must contain a 'saml_response' field when token_type=${Lj1}.`);
          }
          this.subjectToken = A.saml_response;
        } else {
          if (!A.id_token) {
            throw new Mj1(`Executable response must contain a 'id_token' field when token_type=${zK0} or ${DK0}.`);
          }
          this.subjectToken = A.id_token;
        }
      } else {
        if (!A.code) {
          throw new $K0("Executable response must contain a 'code' field when unsuccessful.");
        }
        if (!A.message) {
          throw new wK0("Executable response must contain a 'message' field when unsuccessful.");
        }
        this.errorCode = A.code;
        this.errorMessage = A.message;
      }
    }
    isValid() {
      return !this.isExpired() && this.success;
    }
    isExpired() {
      return this.expirationTime !== undefined && this.expirationTime < Math.round(Date.now() / 1000);
    }
  }
  Js2.ExecutableResponse = Is2;
  class SP extends Error {
    constructor(A) {
      super(A);
      Object.setPrototypeOf(this, new.target.prototype);
    }
  }
  Js2.ExecutableResponseError = SP;
  class CK0 extends SP {}
  Js2.InvalidVersionFieldError = CK0;
  class UK0 extends SP {}
  Js2.InvalidSuccessFieldError = UK0;
  class Ws2 extends SP {}
  Js2.InvalidExpirationTimeFieldError = Ws2;
  class EK0 extends SP {}
  Js2.InvalidTokenTypeFieldError = EK0;
  class $K0 extends SP {}
  Js2.InvalidCodeFieldError = $K0;
  class wK0 extends SP {}
  Js2.InvalidMessageFieldError = wK0;
  class Mj1 extends SP {}
  Js2.InvalidSubjectTokenError = Mj1;
}