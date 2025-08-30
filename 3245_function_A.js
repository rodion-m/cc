function A(B, Q) {
    let Z = Q.getContentType() || "";
    let G = Z.indexOf("application/json") > -1;
    let Y = P0.isObject(B);
    if (Y && P0.isHTMLForm(B)) {
      B = new FormData(B);
    }
    if (P0.isFormData(B)) {
      if (G) {
        return JSON.stringify($X1(B));
      } else {
        return B;
      }
    }
    if (P0.isArrayBuffer(B) || P0.isBuffer(B) || P0.isStream(B) || P0.isFile(B) || P0.isBlob(B) || P0.isReadableStream(B)) {
      return B;
    }
    if (P0.isArrayBufferView(B)) {
      return B.buffer;
    }
    if (P0.isURLSearchParams(B)) {
      Q.setContentType("application/x-www-form-urlencoded;charset=utf-8", false);
      return B.toString();
    }
    let W;
    if (Y) {
      if (Z.indexOf("application/x-www-form-urlencoded") > -1) {
        return Om1(B, this.formSerializer).toString();
      }
      if ((W = P0.isFileList(B)) || Z.indexOf("multipart/form-data") > -1) {
        let J = this.env && this.env.FormData;
        return jj(W ? {
          "files[]": B
        } : B, J && new J(), this.formSerializer);
      }
    }
    if (Y || G) {
      Q.setContentType("application/json", false);
      return bBQ(B);
    }
    return B;
  }