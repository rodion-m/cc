class RK0 extends Ns2.OAuthClientAuthHandler {
    constructor(A, B, Q) {
      super(Q);
      this.url = A;
      this.transporter = B;
    }
    async refreshToken(A, B) {
      let Q = new URLSearchParams({
        grant_type: "refresh_token",
        refresh_token: A
      });
      let Z = {
        "Content-Type": "application/x-www-form-urlencoded",
        ...B
      };
      let G = {
        ...RK0.RETRY_CONFIG,
        url: this.url,
        method: "POST",
        headers: Z,
        data: Q.toString(),
        responseType: "json"
      };
      this.applyClientAuthenticationOptions(G);
      try {
        let Y = await this.transporter.request(G);
        let I = Y.data;
        I.res = Y;
        return I;
      } catch (Y) {
        if (Y instanceof Pw6.GaxiosError && Y.response) {
          throw Ns2.getErrorFromOAuthErrorResponse(Y.response.data, Y);
        }
        throw Y;
      }
    }
  }