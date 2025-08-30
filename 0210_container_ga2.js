class ga2 {
    constructor(A) {
      this.filePath = A.filePath;
      this.formatType = A.formatType;
      this.subjectTokenFieldName = A.subjectTokenFieldName;
    }
    async getSubjectToken(A) {
      let B = this.filePath;
      try {
        B = await s$6(B);
        if (!(await r$6(B)).isFile()) {
          throw new Error();
        }
      } catch (G) {
        if (G instanceof Error) {
          G.message = `The file at ${B} does not exist, or it is not a file. ${G.message}`;
        }
        throw G;
      }
      let Q;
      let Z = await a$6(B, {
        encoding: "utf8"
      });
      if (this.formatType === "text") {
        Q = Z;
      } else if (this.formatType === "json" && this.subjectTokenFieldName) {
        Q = JSON.parse(Z)[this.subjectTokenFieldName];
      }
      if (!Q) {
        throw new Error("Unable to parse the subject_token from the credential_source file");
      }
      return Q;
    }
  }