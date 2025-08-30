class yK0 extends aw6.AuthClient {
    async request(A) {
      return this.transporter.request(A);
    }
    async getAccessToken() {
      return {};
    }
    async getRequestHeaders() {
      return {};
    }
  }