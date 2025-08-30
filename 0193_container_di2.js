class di2 {
    async sha256DigestBase64(A) {
      return bt.createHash("sha256").update(A).digest("base64");
    }
    randomBytesBase64(A) {
      return bt.randomBytes(A).toString("base64");
    }
    async verify(A, B, Q) {
      let Z = bt.createVerify("RSA-SHA256");
      Z.update(B);
      Z.end();
      return Z.verify(A, Q, "base64");
    }
    async sign(A, B) {
      let Q = bt.createSign("RSA-SHA256");
      Q.update(B);
      Q.end();
      return Q.sign(A, "base64");
    }
    decodeBase64StringUtf8(A) {
      return Buffer.from(A, "base64").toString("utf-8");
    }
    encodeBase64StringUtf8(A) {
      return Buffer.from(A, "utf-8").toString("base64");
    }
    async sha256DigestHex(A) {
      return bt.createHash("sha256").update(A).digest("hex");
    }
    async signWithHmacSha256(A, B) {
      let Q = typeof A === "string" ? A : uU6(A);
      return gU6(bt.createHmac("sha256", Q).update(B).digest());
    }
  }