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