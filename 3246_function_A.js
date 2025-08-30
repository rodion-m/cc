function A(B) {
    let Q = this.transitional || Rm1.transitional;
    let Z = Q && Q.forcedJSONParsing;
    let G = this.responseType === "json";
    if (P0.isResponse(B) || P0.isReadableStream(B)) {
      return B;
    }
    if (B && P0.isString(B) && (Z && !this.responseType || G)) {
      let I = (!Q || !Q.silentJSONParsing) && G;
      try {
        return JSON.parse(B);
      } catch (W) {
        if (I) {
          if (W.name === "SyntaxError") {
            throw c2.from(W, c2.ERR_BAD_RESPONSE, this, null, this.response);
          }
          throw W;
        }
      }
    }
    return B;
  }