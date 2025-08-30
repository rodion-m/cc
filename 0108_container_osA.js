class osA {
    constructor(A, B, Q, Z) {
      if (B != null && (!Number.isInteger(B) || B < 0)) {
        throw new C84("maxRedirections must be a positive number");
      }
      GL.validateHandler(Z, Q.method, Q.upgrade);
      this.dispatch = A;
      this.location = null;
      this.abort = null;
      this.opts = {
        ...Q,
        maxRedirections: 0
      };
      this.maxRedirections = B;
      this.handler = Z;
      this.history = [];
      this.redirectionLimitReached = false;
      if (GL.isStream(this.opts.body)) {
        if (GL.bodyLength(this.opts.body) === 0) {
          this.opts.body.on("data", function () {
            D90(false);
          });
        }
        if (typeof this.opts.body.readableDidRead !== "boolean") {
          this.opts.body[G61] = false;
          U84.prototype.on.call(this.opts.body, "data", function () {
            this[G61] = true;
          });
        }
      } else if (this.opts.body && typeof this.opts.body.pipeTo === "function") {
        this.opts.body = new z90(this.opts.body);
      } else if (this.opts.body && typeof this.opts.body !== "string" && !ArrayBuffer.isView(this.opts.body) && GL.isIterable(this.opts.body)) {
        this.opts.body = new z90(this.opts.body);
      }
    }
    onConnect(A) {
      this.abort = A;
      this.handler.onConnect(A, {
        history: this.history
      });
    }
    onUpgrade(A, B, Q) {
      this.handler.onUpgrade(A, B, Q);
    }
    onError(A) {
      this.handler.onError(A);
    }
    onHeaders(A, B, Q, Z) {
      this.location = this.history.length >= this.maxRedirections || GL.isDisturbed(this.opts.body) ? null : $84(A, B);
      if (this.opts.throwOnMaxRedirect && this.history.length >= this.maxRedirections) {
        if (this.request) {
          this.request.abort(new Error("max redirects"));
        }
        this.redirectionLimitReached = true;
        this.abort(new Error("max redirects"));
        return;
      }
      if (this.opts.origin) {
        this.history.push(new URL(this.opts.path, this.opts.origin));
      }
      if (!this.location) {
        return this.handler.onHeaders(A, B, Q, Z);
      }
      let {
        origin: G,
        pathname: Y,
        search: I
      } = GL.parseURL(new URL(this.location, this.opts.origin && new URL(this.opts.path, this.opts.origin)));
      let W = I ? `${Y}${I}` : Y;
      this.opts.headers = w84(this.opts.headers, A === 303, this.opts.origin !== G);
      this.opts.path = W;
      this.opts.origin = G;
      this.opts.maxRedirections = 0;
      this.opts.query = null;
      if (A === 303 && this.opts.method !== "HEAD") {
        this.opts.method = "GET";
        this.opts.body = null;
      }
    }
    onData(A) {
      if (this.location) ;else {
        return this.handler.onData(A);
      }
    }
    onComplete(A) {
      if (this.location) {
        this.location = null;
        this.abort = null;
        this.dispatch(this.opts, this);
      } else {
        this.handler.onComplete(A);
      }
    }
    onBodySent(A) {
      if (this.handler.onBodySent) {
        this.handler.onBodySent(A);
      }
    }
  }