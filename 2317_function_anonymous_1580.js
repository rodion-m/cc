En2 => {
  Object.defineProperty(En2, "__esModule", {
    value: true
  });
  En2.LoginTicket = undefined;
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
  En2.LoginTicket = Un2;
}