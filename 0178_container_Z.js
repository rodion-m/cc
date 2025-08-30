class Z {
      constructor(G) {
        if (arguments.length < 1) {
          throw new A.TypeError(`Failed to construct 'URL': 1 argument required, but only ${arguments.length} present.`);
        }
        let Y = [];
        {
          let I = arguments[0];
          I = VF.USVString(I, {
            context: "Failed to construct 'URL': parameter 1",
            globals: A
          });
          Y.push(I);
        }
        {
          let I = arguments[1];
          if (I !== undefined) {
            I = VF.USVString(I, {
              context: "Failed to construct 'URL': parameter 2",
              globals: A
            });
          }
          Y.push(I);
        }
        return yD6.setup(Object.create(new.target.prototype), A, Y);
      }
      toJSON() {
        let G = this ?? A;
        if (!yD6.is(G)) {
          throw new A.TypeError("'toJSON' called on an object that is not a valid instance of URL.");
        }
        return G[x5].toJSON();
      }
      get href() {
        let G = this ?? A;
        if (!yD6.is(G)) {
          throw new A.TypeError("'get href' called on an object that is not a valid instance of URL.");
        }
        return G[x5].href;
      }
      set href(G) {
        let Y = this ?? A;
        if (!yD6.is(Y)) {
          throw new A.TypeError("'set href' called on an object that is not a valid instance of URL.");
        }
        G = VF.USVString(G, {
          context: "Failed to set the 'href' property on 'URL': The provided value",
          globals: A
        });
        Y[x5].href = G;
      }
      toString() {
        let G = this;
        if (!yD6.is(G)) {
          throw new A.TypeError("'toString' called on an object that is not a valid instance of URL.");
        }
        return G[x5].href;
      }
      get origin() {
        let G = this ?? A;
        if (!yD6.is(G)) {
          throw new A.TypeError("'get origin' called on an object that is not a valid instance of URL.");
        }
        return G[x5].origin;
      }
      get protocol() {
        let G = this ?? A;
        if (!yD6.is(G)) {
          throw new A.TypeError("'get protocol' called on an object that is not a valid instance of URL.");
        }
        return G[x5].protocol;
      }
      set protocol(G) {
        let Y = this ?? A;
        if (!yD6.is(Y)) {
          throw new A.TypeError("'set protocol' called on an object that is not a valid instance of URL.");
        }
        G = VF.USVString(G, {
          context: "Failed to set the 'protocol' property on 'URL': The provided value",
          globals: A
        });
        Y[x5].protocol = G;
      }
      get username() {
        let G = this ?? A;
        if (!yD6.is(G)) {
          throw new A.TypeError("'get username' called on an object that is not a valid instance of URL.");
        }
        return G[x5].username;
      }
      set username(G) {
        let Y = this ?? A;
        if (!yD6.is(Y)) {
          throw new A.TypeError("'set username' called on an object that is not a valid instance of URL.");
        }
        G = VF.USVString(G, {
          context: "Failed to set the 'username' property on 'URL': The provided value",
          globals: A
        });
        Y[x5].username = G;
      }
      get password() {
        let G = this ?? A;
        if (!yD6.is(G)) {
          throw new A.TypeError("'get password' called on an object that is not a valid instance of URL.");
        }
        return G[x5].password;
      }
      set password(G) {
        let Y = this ?? A;
        if (!yD6.is(Y)) {
          throw new A.TypeError("'set password' called on an object that is not a valid instance of URL.");
        }
        G = VF.USVString(G, {
          context: "Failed to set the 'password' property on 'URL': The provided value",
          globals: A
        });
        Y[x5].password = G;
      }
      get host() {
        let G = this ?? A;
        if (!yD6.is(G)) {
          throw new A.TypeError("'get host' called on an object that is not a valid instance of URL.");
        }
        return G[x5].host;
      }
      set host(G) {
        let Y = this ?? A;
        if (!yD6.is(Y)) {
          throw new A.TypeError("'set host' called on an object that is not a valid instance of URL.");
        }
        G = VF.USVString(G, {
          context: "Failed to set the 'host' property on 'URL': The provided value",
          globals: A
        });
        Y[x5].host = G;
      }
      get hostname() {
        let G = this ?? A;
        if (!yD6.is(G)) {
          throw new A.TypeError("'get hostname' called on an object that is not a valid instance of URL.");
        }
        return G[x5].hostname;
      }
      set hostname(G) {
        let Y = this ?? A;
        if (!yD6.is(Y)) {
          throw new A.TypeError("'set hostname' called on an object that is not a valid instance of URL.");
        }
        G = VF.USVString(G, {
          context: "Failed to set the 'hostname' property on 'URL': The provided value",
          globals: A
        });
        Y[x5].hostname = G;
      }
      get port() {
        let G = this ?? A;
        if (!yD6.is(G)) {
          throw new A.TypeError("'get port' called on an object that is not a valid instance of URL.");
        }
        return G[x5].port;
      }
      set port(G) {
        let Y = this ?? A;
        if (!yD6.is(Y)) {
          throw new A.TypeError("'set port' called on an object that is not a valid instance of URL.");
        }
        G = VF.USVString(G, {
          context: "Failed to set the 'port' property on 'URL': The provided value",
          globals: A
        });
        Y[x5].port = G;
      }
      get pathname() {
        let G = this ?? A;
        if (!yD6.is(G)) {
          throw new A.TypeError("'get pathname' called on an object that is not a valid instance of URL.");
        }
        return G[x5].pathname;
      }
      set pathname(G) {
        let Y = this ?? A;
        if (!yD6.is(Y)) {
          throw new A.TypeError("'set pathname' called on an object that is not a valid instance of URL.");
        }
        G = VF.USVString(G, {
          context: "Failed to set the 'pathname' property on 'URL': The provided value",
          globals: A
        });
        Y[x5].pathname = G;
      }
      get search() {
        let G = this ?? A;
        if (!yD6.is(G)) {
          throw new A.TypeError("'get search' called on an object that is not a valid instance of URL.");
        }
        return G[x5].search;
      }
      set search(G) {
        let Y = this ?? A;
        if (!yD6.is(Y)) {
          throw new A.TypeError("'set search' called on an object that is not a valid instance of URL.");
        }
        G = VF.USVString(G, {
          context: "Failed to set the 'search' property on 'URL': The provided value",
          globals: A
        });
        Y[x5].search = G;
      }
      get searchParams() {
        let G = this ?? A;
        if (!yD6.is(G)) {
          throw new A.TypeError("'get searchParams' called on an object that is not a valid instance of URL.");
        }
        return tK.getSameObject(this, "searchParams", () => {
          return tK.tryWrapperForImpl(G[x5].searchParams);
        });
      }
      get hash() {
        let G = this ?? A;
        if (!yD6.is(G)) {
          throw new A.TypeError("'get hash' called on an object that is not a valid instance of URL.");
        }
        return G[x5].hash;
      }
      set hash(G) {
        let Y = this ?? A;
        if (!yD6.is(Y)) {
          throw new A.TypeError("'set hash' called on an object that is not a valid instance of URL.");
        }
        G = VF.USVString(G, {
          context: "Failed to set the 'hash' property on 'URL': The provided value",
          globals: A
        });
        Y[x5].hash = G;
      }
      static parse(G) {
        if (arguments.length < 1) {
          throw new A.TypeError(`Failed to execute 'parse' on 'URL': 1 argument required, but only ${arguments.length} present.`);
        }
        let Y = [];
        {
          let I = arguments[0];
          I = VF.USVString(I, {
            context: "Failed to execute 'parse' on 'URL': parameter 1",
            globals: A
          });
          Y.push(I);
        }
        {
          let I = arguments[1];
          if (I !== undefined) {
            I = VF.USVString(I, {
              context: "Failed to execute 'parse' on 'URL': parameter 2",
              globals: A
            });
          }
          Y.push(I);
        }
        return tK.tryWrapperForImpl(QM.implementation.parse(A, ...Y));
      }
      static canParse(G) {
        if (arguments.length < 1) {
          throw new A.TypeError(`Failed to execute 'canParse' on 'URL': 1 argument required, but only ${arguments.length} present.`);
        }
        let Y = [];
        {
          let I = arguments[0];
          I = VF.USVString(I, {
            context: "Failed to execute 'canParse' on 'URL': parameter 1",
            globals: A
          });
          Y.push(I);
        }
        {
          let I = arguments[1];
          if (I !== undefined) {
            I = VF.USVString(I, {
              context: "Failed to execute 'canParse' on 'URL': parameter 2",
              globals: A
            });
          }
          Y.push(I);
        }
        return QM.implementation.canParse(...Y);
      }
    }