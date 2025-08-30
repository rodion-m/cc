(dE8, gnA) => {
  var y8 = X1("node:diagnostics_channel");
  var MQ0 = X1("node:util");
  var f$1 = MQ0.debuglog("undici");
  var LQ0 = MQ0.debuglog("fetch");
  var sh = MQ0.debuglog("websocket");
  var hnA = false;
  var U94 = {
    beforeConnect: y8.channel("undici:client:beforeConnect"),
    connected: y8.channel("undici:client:connected"),
    connectError: y8.channel("undici:client:connectError"),
    sendHeaders: y8.channel("undici:client:sendHeaders"),
    create: y8.channel("undici:request:create"),
    bodySent: y8.channel("undici:request:bodySent"),
    headers: y8.channel("undici:request:headers"),
    trailers: y8.channel("undici:request:trailers"),
    error: y8.channel("undici:request:error"),
    open: y8.channel("undici:websocket:open"),
    close: y8.channel("undici:websocket:close"),
    socketError: y8.channel("undici:websocket:socket_error"),
    ping: y8.channel("undici:websocket:ping"),
    pong: y8.channel("undici:websocket:pong")
  };
  if (f$1.enabled || LQ0.enabled) {
    let A = LQ0.enabled ? LQ0 : f$1;
    y8.channel("undici:client:beforeConnect").subscribe(B => {
      let {
        connectParams: {
          version: Q,
          protocol: Z,
          port: G,
          host: Y
        }
      } = B;
      A("connecting to %s using %s%s", `${Y}${G ? `:${G}` : ""}`, Z, Q);
    });
    y8.channel("undici:client:connected").subscribe(B => {
      let {
        connectParams: {
          version: Q,
          protocol: Z,
          port: G,
          host: Y
        }
      } = B;
      A("connected to %s using %s%s", `${Y}${G ? `:${G}` : ""}`, Z, Q);
    });
    y8.channel("undici:client:connectError").subscribe(B => {
      let {
        connectParams: {
          version: Q,
          protocol: Z,
          port: G,
          host: Y
        },
        error: I
      } = B;
      A("connection to %s using %s%s errored - %s", `${Y}${G ? `:${G}` : ""}`, Z, Q, I.message);
    });
    y8.channel("undici:client:sendHeaders").subscribe(B => {
      let {
        request: {
          method: Q,
          path: Z,
          origin: G
        }
      } = B;
      A("sending request to %s %s/%s", Q, G, Z);
    });
    y8.channel("undici:request:headers").subscribe(B => {
      let {
        request: {
          method: Q,
          path: Z,
          origin: G
        },
        response: {
          statusCode: Y
        }
      } = B;
      A("received response to %s %s/%s - HTTP %d", Q, G, Z, Y);
    });
    y8.channel("undici:request:trailers").subscribe(B => {
      let {
        request: {
          method: Q,
          path: Z,
          origin: G
        }
      } = B;
      A("trailers received from %s %s/%s", Q, G, Z);
    });
    y8.channel("undici:request:error").subscribe(B => {
      let {
        request: {
          method: Q,
          path: Z,
          origin: G
        },
        error: Y
      } = B;
      A("request to %s %s/%s errored - %s", Q, G, Z, Y.message);
    });
    hnA = true;
  }
  if (sh.enabled) {
    if (!hnA) {
      let A = f$1.enabled ? f$1 : sh;
      y8.channel("undici:client:beforeConnect").subscribe(B => {
        let {
          connectParams: {
            version: Q,
            protocol: Z,
            port: G,
            host: Y
          }
        } = B;
        A("connecting to %s%s using %s%s", Y, G ? `:${G}` : "", Z, Q);
      });
      y8.channel("undici:client:connected").subscribe(B => {
        let {
          connectParams: {
            version: Q,
            protocol: Z,
            port: G,
            host: Y
          }
        } = B;
        A("connected to %s%s using %s%s", Y, G ? `:${G}` : "", Z, Q);
      });
      y8.channel("undici:client:connectError").subscribe(B => {
        let {
          connectParams: {
            version: Q,
            protocol: Z,
            port: G,
            host: Y
          },
          error: I
        } = B;
        A("connection to %s%s using %s%s errored - %s", Y, G ? `:${G}` : "", Z, Q, I.message);
      });
      y8.channel("undici:client:sendHeaders").subscribe(B => {
        let {
          request: {
            method: Q,
            path: Z,
            origin: G
          }
        } = B;
        A("sending request to %s %s/%s", Q, G, Z);
      });
    }
    y8.channel("undici:websocket:open").subscribe(A => {
      let {
        address: {
          address: B,
          port: Q
        }
      } = A;
      sh("connection opened %s%s", B, Q ? `:${Q}` : "");
    });
    y8.channel("undici:websocket:close").subscribe(A => {
      let {
        websocket: B,
        code: Q,
        reason: Z
      } = A;
      sh("closed connection to %s - %s %s", B.url, Q, Z);
    });
    y8.channel("undici:websocket:socket_error").subscribe(A => {
      sh("connection errored - %s", A.message);
    });
    y8.channel("undici:websocket:ping").subscribe(A => {
      sh("ping received");
    });
    y8.channel("undici:websocket:pong").subscribe(A => {
      sh("pong received");
    });
  }
  gnA.exports = {
    channels: U94
  };
}