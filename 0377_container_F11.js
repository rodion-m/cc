class F11 {
    compose(A) {
      return new ux1(this, A);
    }
    static createSsl(A, B, Q, Z) {
      o$0(A, "Root certificate");
      o$0(B, "Private key");
      o$0(Q, "Certificate chain");
      if (B && !Q) {
        throw new Error("Private key must be given with accompanying certificate chain");
      }
      if (!B && Q) {
        throw new Error("Certificate chain must be given with accompanying private key");
      }
      let Y = gG1.createSecureContext({
        ca: A ?? t$0.getDefaultRootsData() ?? undefined,
        key: B ?? undefined,
        cert: Q ?? undefined,
        ciphers: t$0.CIPHER_SUITES
      });
      return new gx1(Y, Z ?? {});
    }
    static createFromSecureContext(A, B) {
      return new gx1(A, B ?? {});
    }
    static createInsecure() {
      return new e$0();
    }
  }