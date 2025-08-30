ms2 => {
  Object.defineProperty(ms2, "__esModule", {
    value: true
  });
  ms2.PassThroughClient = undefined;
  var aw6 = IM();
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
  ms2.PassThroughClient = yK0;
  var sw6 = new yK0();
  sw6.getAccessToken();
}