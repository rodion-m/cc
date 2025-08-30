class Un2 {
    constructor(A, B) {
      this.envelope = A;
      this.payload = B;
    }
    getEnvelope() {
      return this.envelope;
    }
    getPayload() {
      return this.payload;
    }
    getUserId() {
      let A = this.getPayload();
      if (A && A.sub) {
        return A.sub;
      }
      return null;
    }
    getAttributes() {
      return {
        envelope: this.getEnvelope(),
        payload: this.getPayload()
      };
    }
  }