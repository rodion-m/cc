TD6 => {
  var K7 = cF0();
  var zp2 = lF0();
  var RD6 = nF0();
  TD6.implementation = class A {
    constructor(B, [Q, Z]) {
      let G = null;
      if (Z !== undefined) {
        G = K7.basicURLParse(Z);
        if (G === null) {
          throw new TypeError(`Invalid base URL: ${Z}`);
        }
      }
      let Y = K7.basicURLParse(Q, {
        baseURL: G
      });
      if (Y === null) {
        throw new TypeError(`Invalid URL: ${Q}`);
      }
      let I = Y.query !== null ? Y.query : "";
      this._url = Y;
      this._query = RD6.createImpl(B, [I], {
        doNotStripQMark: true
      });
      this._query._url = this;
    }
    static parse(B, Q, Z) {
      try {
        return new A(B, [Q, Z]);
      } catch {
        return null;
      }
    }
    static canParse(B, Q) {
      let Z = null;
      if (Q !== undefined) {
        Z = K7.basicURLParse(Q);
        if (Z === null) {
          return false;
        }
      }
      if (K7.basicURLParse(B, {
        baseURL: Z
      }) === null) {
        return false;
      }
      return true;
    }
    get href() {
      return K7.serializeURL(this._url);
    }
    set href(B) {
      let Q = K7.basicURLParse(B);
      if (Q === null) {
        throw new TypeError(`Invalid URL: ${B}`);
      }
      this._url = Q;
      this._query._list.splice(0);
      let {
        query: Z
      } = Q;
      if (Z !== null) {
        this._query._list = zp2.parseUrlencodedString(Z);
      }
    }
    get origin() {
      return K7.serializeURLOrigin(this._url);
    }
    get protocol() {
      return `${this._url.scheme}:`;
    }
    set protocol(B) {
      K7.basicURLParse(`${B}:`, {
        url: this._url,
        stateOverride: "scheme start"
      });
    }
    get username() {
      return this._url.username;
    }
    set username(B) {
      if (K7.cannotHaveAUsernamePasswordPort(this._url)) {
        return;
      }
      K7.setTheUsername(this._url, B);
    }
    get password() {
      return this._url.password;
    }
    set password(B) {
      if (K7.cannotHaveAUsernamePasswordPort(this._url)) {
        return;
      }
      K7.setThePassword(this._url, B);
    }
    get host() {
      let B = this._url;
      if (B.host === null) {
        return "";
      }
      if (B.port === null) {
        return K7.serializeHost(B.host);
      }
      return `${K7.serializeHost(B.host)}:${K7.serializeInteger(B.port)}`;
    }
    set host(B) {
      if (K7.hasAnOpaquePath(this._url)) {
        return;
      }
      K7.basicURLParse(B, {
        url: this._url,
        stateOverride: "host"
      });
    }
    get hostname() {
      if (this._url.host === null) {
        return "";
      }
      return K7.serializeHost(this._url.host);
    }
    set hostname(B) {
      if (K7.hasAnOpaquePath(this._url)) {
        return;
      }
      K7.basicURLParse(B, {
        url: this._url,
        stateOverride: "hostname"
      });
    }
    get port() {
      if (this._url.port === null) {
        return "";
      }
      return K7.serializeInteger(this._url.port);
    }
    set port(B) {
      if (K7.cannotHaveAUsernamePasswordPort(this._url)) {
        return;
      }
      if (B === "") {
        this._url.port = null;
      } else {
        K7.basicURLParse(B, {
          url: this._url,
          stateOverride: "port"
        });
      }
    }
    get pathname() {
      return K7.serializePath(this._url);
    }
    set pathname(B) {
      if (K7.hasAnOpaquePath(this._url)) {
        return;
      }
      this._url.path = [];
      K7.basicURLParse(B, {
        url: this._url,
        stateOverride: "path start"
      });
    }
    get search() {
      if (this._url.query === null || this._url.query === "") {
        return "";
      }
      return `?${this._url.query}`;
    }
    set search(B) {
      let Q = this._url;
      if (B === "") {
        Q.query = null;
        this._query._list = [];
        return;
      }
      let Z = B[0] === "?" ? B.substring(1) : B;
      Q.query = "";
      K7.basicURLParse(Z, {
        url: Q,
        stateOverride: "query"
      });
      this._query._list = zp2.parseUrlencodedString(Z);
    }
    get searchParams() {
      return this._query;
    }
    get hash() {
      if (this._url.fragment === null || this._url.fragment === "") {
        return "";
      }
      return `#${this._url.fragment}`;
    }
    set hash(B) {
      if (B === "") {
        this._url.fragment = null;
        return;
      }
      let Q = B[0] === "#" ? B.substring(1) : B;
      this._url.fragment = "";
      K7.basicURLParse(Q, {
        url: this._url,
        stateOverride: "fragment"
      });
    }
    toJSON() {
      return this.href;
    }
  };
}