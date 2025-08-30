class _q0 extends S11 {
    constructor(A, B) {
      super(A, B);
      this.options = Object.assign(Object.assign({}, A), B);
    }
    _equals(A) {
      if (this === A) {
        return true;
      }
      if (!(A instanceof _q0)) {
        return false;
      }
      if (Buffer.isBuffer(this.options.ca) && Buffer.isBuffer(A.options.ca)) {
        if (!this.options.ca.equals(A.options.ca)) {
          return false;
        }
      } else if (this.options.ca !== A.options.ca) {
        return false;
      }
      if (Array.isArray(this.options.cert) && Array.isArray(A.options.cert)) {
        if (this.options.cert.length !== A.options.cert.length) {
          return false;
        }
        for (let B = 0; B < this.options.cert.length; B++) {
          let Q = this.options.cert[B];
          let Z = A.options.cert[B];
          if (Buffer.isBuffer(Q) && Buffer.isBuffer(Z)) {
            if (!Q.equals(Z)) {
              return false;
            }
          } else if (Q !== Z) {
            return false;
          }
        }
      } else if (this.options.cert !== A.options.cert) {
        return false;
      }
      if (Array.isArray(this.options.key) && Array.isArray(A.options.key)) {
        if (this.options.key.length !== A.options.key.length) {
          return false;
        }
        for (let B = 0; B < this.options.key.length; B++) {
          let Q = this.options.key[B];
          let Z = A.options.key[B];
          if (Buffer.isBuffer(Q) && Buffer.isBuffer(Z)) {
            if (!Q.equals(Z)) {
              return false;
            }
          } else if (Q !== Z) {
            return false;
          }
        }
      } else if (this.options.key !== A.options.key) {
        return false;
      }
      if (this.options.requestCert !== A.options.requestCert) {
        return false;
      }
      return true;
    }
  }