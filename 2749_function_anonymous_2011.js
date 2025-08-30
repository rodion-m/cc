TNB => {
  var __dirname = "/home/runner/code/tmp/claude-cli-external-build-2225/node_modules/@grpc/grpc-js/build/src";
  Object.defineProperty(TNB, "__esModule", {
    value: true
  });
  TNB.registerChannelzSocket = TNB.registerChannelzServer = TNB.registerChannelzSubchannel = TNB.registerChannelzChannel = TNB.ChannelzCallTrackerStub = TNB.ChannelzCallTracker = TNB.ChannelzChildrenTrackerStub = TNB.ChannelzChildrenTracker = TNB.ChannelzTrace = TNB.ChannelzTraceStub = undefined;
  TNB.unregisterChannelzRef = V35;
  TNB.getChannelzHandlers = ONB;
  TNB.getChannelzServiceDefinition = RNB;
  TNB.setup = N35;
  var qv1 = X1("net");
  var nm = h$B();
  var WY1 = ZE();
  var JY1 = d6();
  var W35 = GE();
  var J35 = ax1();
  var X35 = Vw0();
  function ew0(A) {
    return {
      channel_id: A.id,
      name: A.name
    };
  }
  function Aq0(A) {
    return {
      subchannel_id: A.id,
      name: A.name
    };
  }
  function F35(A) {
    return {
      server_id: A.id
    };
  }
  function Nv1(A) {
    return {
      socket_id: A.id,
      name: A.name
    };
  }
  var zNB = 32;
  var Bq0 = 100;
  class ENB {
    constructor() {
      this.events = [];
      this.creationTimestamp = new Date();
      this.eventsLogged = 0;
    }
    addTrace() {}
    getTraceMessage() {
      return {
        creation_timestamp: gM(this.creationTimestamp),
        num_events_logged: this.eventsLogged,
        events: []
      };
    }
  }
  TNB.ChannelzTraceStub = ENB;
  class $NB {
    constructor() {
      this.events = [];
      this.eventsLogged = 0;
      this.creationTimestamp = new Date();
    }
    addTrace(A, B, Q) {
      let Z = new Date();
      this.events.push({
        description: B,
        severity: A,
        timestamp: Z,
        childChannel: Q?.kind === "channel" ? Q : undefined,
        childSubchannel: Q?.kind === "subchannel" ? Q : undefined
      });
      if (this.events.length >= zNB * 2) {
        this.events = this.events.slice(zNB);
      }
      this.eventsLogged += 1;
    }
    getTraceMessage() {
      return {
        creation_timestamp: gM(this.creationTimestamp),
        num_events_logged: this.eventsLogged,
        events: this.events.map(A => {
          return {
            description: A.description,
            severity: A.severity,
            timestamp: gM(A.timestamp),
            channel_ref: A.childChannel ? ew0(A.childChannel) : null,
            subchannel_ref: A.childSubchannel ? Aq0(A.childSubchannel) : null
          };
        })
      };
    }
  }
  TNB.ChannelzTrace = $NB;
  class Qq0 {
    constructor() {
      this.channelChildren = new nm.OrderedMap();
      this.subchannelChildren = new nm.OrderedMap();
      this.socketChildren = new nm.OrderedMap();
      this.trackerMap = {
        channel: this.channelChildren,
        subchannel: this.subchannelChildren,
        socket: this.socketChildren
      };
    }
    refChild(A) {
      let B = this.trackerMap[A.kind];
      let Q = B.find(A.id);
      if (Q.equals(B.end())) {
        B.setElement(A.id, {
          ref: A,
          count: 1
        }, Q);
      } else {
        Q.pointer[1].count += 1;
      }
    }
    unrefChild(A) {
      let B = this.trackerMap[A.kind];
      let Q = B.getElementByKey(A.id);
      if (Q !== undefined) {
        Q.count -= 1;
        if (Q.count === 0) {
          B.eraseElementByKey(A.id);
        }
      }
    }
    getChildLists() {
      return {
        channels: this.channelChildren,
        subchannels: this.subchannelChildren,
        sockets: this.socketChildren
      };
    }
  }
  TNB.ChannelzChildrenTracker = Qq0;
  class wNB extends Qq0 {
    refChild() {}
    unrefChild() {}
  }
  TNB.ChannelzChildrenTrackerStub = wNB;
  class Zq0 {
    constructor() {
      this.callsStarted = 0;
      this.callsSucceeded = 0;
      this.callsFailed = 0;
      this.lastCallStartedTimestamp = null;
    }
    addCallStarted() {
      this.callsStarted += 1;
      this.lastCallStartedTimestamp = new Date();
    }
    addCallSucceeded() {
      this.callsSucceeded += 1;
    }
    addCallFailed() {
      this.callsFailed += 1;
    }
  }
  TNB.ChannelzCallTracker = Zq0;
  class qNB extends Zq0 {
    addCallStarted() {}
    addCallSucceeded() {}
    addCallFailed() {}
  }
  TNB.ChannelzCallTrackerStub = qNB;
  var tP = {
    channel: new nm.OrderedMap(),
    subchannel: new nm.OrderedMap(),
    server: new nm.OrderedMap(),
    socket: new nm.OrderedMap()
  };
  var Lv1 = A => {
    let B = 1;
    function Q() {
      return B++;
    }
    let Z = tP[A];
    return (G, Y, I) => {
      let W = Q();
      let J = {
        id: W,
        name: G,
        kind: A
      };
      if (I) {
        Z.setElement(W, {
          ref: J,
          getInfo: Y
        });
      }
      return J;
    };
  };
  TNB.registerChannelzChannel = Lv1("channel");
  TNB.registerChannelzSubchannel = Lv1("subchannel");
  TNB.registerChannelzServer = Lv1("server");
  TNB.registerChannelzSocket = Lv1("socket");
  function V35(A) {
    tP[A.kind].eraseElementByKey(A.id);
  }
  function K35(A) {
    let B = Number.parseInt(A, 16);
    return [B / 256 | 0, B % 256];
  }
  function DNB(A) {
    if (A === "") {
      return [];
    }
    let B = A.split(":").map(Z => K35(Z));
    return [].concat(...B);
  }
  function H35(A) {
    return qv1.isIPv6(A) && A.toLowerCase().startsWith("::ffff:") && qv1.isIPv4(A.substring(7));
  }
  function CNB(A) {
    return Buffer.from(Uint8Array.from(A.split(".").map(B => Number.parseInt(B))));
  }
  function z35(A) {
    if (qv1.isIPv4(A)) {
      return CNB(A);
    } else if (H35(A)) {
      return CNB(A.substring(7));
    } else if (qv1.isIPv6(A)) {
      let B;
      let Q;
      let Z = A.indexOf("::");
      if (Z === -1) {
        B = A;
        Q = "";
      } else {
        B = A.substring(0, Z);
        Q = A.substring(Z + 2);
      }
      let G = Buffer.from(DNB(B));
      let Y = Buffer.from(DNB(Q));
      let I = Buffer.alloc(16 - G.length - Y.length, 0);
      return Buffer.concat([G, I, Y]);
    } else {
      return null;
    }
  }
  function NNB(A) {
    switch (A) {
      case WY1.ConnectivityState.CONNECTING:
        return {
          state: "CONNECTING"
        };
      case WY1.ConnectivityState.IDLE:
        return {
          state: "IDLE"
        };
      case WY1.ConnectivityState.READY:
        return {
          state: "READY"
        };
      case WY1.ConnectivityState.SHUTDOWN:
        return {
          state: "SHUTDOWN"
        };
      case WY1.ConnectivityState.TRANSIENT_FAILURE:
        return {
          state: "TRANSIENT_FAILURE"
        };
      default:
        return {
          state: "UNKNOWN"
        };
    }
  }
  function gM(A) {
    if (!A) {
      return null;
    }
    let B = A.getTime();
    return {
      seconds: B / 1000 | 0,
      nanos: B % 1000 * 1000000
    };
  }
  function LNB(A) {
    let B = A.getInfo();
    let Q = [];
    let Z = [];
    B.children.channels.forEach(G => {
      Q.push(ew0(G[1].ref));
    });
    B.children.subchannels.forEach(G => {
      Z.push(Aq0(G[1].ref));
    });
    return {
      ref: ew0(A.ref),
      data: {
        target: B.target,
        state: NNB(B.state),
        calls_started: B.callTracker.callsStarted,
        calls_succeeded: B.callTracker.callsSucceeded,
        calls_failed: B.callTracker.callsFailed,
        last_call_started_timestamp: gM(B.callTracker.lastCallStartedTimestamp),
        trace: B.trace.getTraceMessage()
      },
      channel_ref: Q,
      subchannel_ref: Z
    };
  }
  function D35(A, B) {
    let Q = parseInt(A.request.channel_id, 10);
    let Z = tP.channel.getElementByKey(Q);
    if (Z === undefined) {
      B({
        code: JY1.Status.NOT_FOUND,
        details: "No channel data found for id " + Q
      });
      return;
    }
    B(null, {
      channel: LNB(Z)
    });
  }
  function C35(A, B) {
    let Q = parseInt(A.request.max_results, 10) || Bq0;
    let Z = [];
    let G = parseInt(A.request.start_channel_id, 10);
    let Y = tP.channel;
    let I;
    for (I = Y.lowerBound(G); !I.equals(Y.end()) && Z.length < Q; I = I.next()) {
      Z.push(LNB(I.pointer[1]));
    }
    B(null, {
      channel: Z,
      end: I.equals(Y.end())
    });
  }
  function MNB(A) {
    let B = A.getInfo();
    let Q = [];
    B.listenerChildren.sockets.forEach(Z => {
      Q.push(Nv1(Z[1].ref));
    });
    return {
      ref: F35(A.ref),
      data: {
        calls_started: B.callTracker.callsStarted,
        calls_succeeded: B.callTracker.callsSucceeded,
        calls_failed: B.callTracker.callsFailed,
        last_call_started_timestamp: gM(B.callTracker.lastCallStartedTimestamp),
        trace: B.trace.getTraceMessage()
      },
      listen_socket: Q
    };
  }
  function U35(A, B) {
    let Q = parseInt(A.request.server_id, 10);
    let G = tP.server.getElementByKey(Q);
    if (G === undefined) {
      B({
        code: JY1.Status.NOT_FOUND,
        details: "No server data found for id " + Q
      });
      return;
    }
    B(null, {
      server: MNB(G)
    });
  }
  function E35(A, B) {
    let Q = parseInt(A.request.max_results, 10) || Bq0;
    let Z = parseInt(A.request.start_server_id, 10);
    let G = tP.server;
    let Y = [];
    let I;
    for (I = G.lowerBound(Z); !I.equals(G.end()) && Y.length < Q; I = I.next()) {
      Y.push(MNB(I.pointer[1]));
    }
    B(null, {
      server: Y,
      end: I.equals(G.end())
    });
  }
  function $35(A, B) {
    let Q = parseInt(A.request.subchannel_id, 10);
    let Z = tP.subchannel.getElementByKey(Q);
    if (Z === undefined) {
      B({
        code: JY1.Status.NOT_FOUND,
        details: "No subchannel data found for id " + Q
      });
      return;
    }
    let G = Z.getInfo();
    let Y = [];
    G.children.sockets.forEach(W => {
      Y.push(Nv1(W[1].ref));
    });
    let I = {
      ref: Aq0(Z.ref),
      data: {
        target: G.target,
        state: NNB(G.state),
        calls_started: G.callTracker.callsStarted,
        calls_succeeded: G.callTracker.callsSucceeded,
        calls_failed: G.callTracker.callsFailed,
        last_call_started_timestamp: gM(G.callTracker.lastCallStartedTimestamp),
        trace: G.trace.getTraceMessage()
      },
      socket_ref: Y
    };
    B(null, {
      subchannel: I
    });
  }
  function UNB(A) {
    if (W35.isTcpSubchannelAddress(A)) {
      return {
        address: "tcpip_address",
        tcpip_address: {
          ip_address: z35(A.host) ?? undefined,
          port: A.port
        }
      };
    } else {
      return {
        address: "uds_address",
        uds_address: {
          filename: A.path
        }
      };
    }
  }
  function w35(A, B) {
    let W = parseInt(A.request.socket_id, 10);
    let J = tP.socket.getElementByKey(W);
    if (J === undefined) {
      B({
        code: JY1.Status.NOT_FOUND,
        details: "No socket data found for id " + W
      });
      return;
    }
    let X = J.getInfo();
    let F = X.security ? {
      model: "tls",
      tls: {
        cipher_suite: X.security.cipherSuiteStandardName ? "standard_name" : "other_name",
        standard_name: X.security.cipherSuiteStandardName ?? undefined,
        other_name: X.security.cipherSuiteOtherName ?? undefined,
        local_certificate: X.security.localCertificate ?? undefined,
        remote_certificate: X.security.remoteCertificate ?? undefined
      }
    } : null;
    let V = {
      ref: Nv1(J.ref),
      local: X.localAddress ? UNB(X.localAddress) : null,
      remote: X.remoteAddress ? UNB(X.remoteAddress) : null,
      remote_name: X.remoteName ?? undefined,
      security: F,
      data: {
        keep_alives_sent: X.keepAlivesSent,
        streams_started: X.streamsStarted,
        streams_succeeded: X.streamsSucceeded,
        streams_failed: X.streamsFailed,
        last_local_stream_created_timestamp: gM(X.lastLocalStreamCreatedTimestamp),
        last_remote_stream_created_timestamp: gM(X.lastRemoteStreamCreatedTimestamp),
        messages_received: X.messagesReceived,
        messages_sent: X.messagesSent,
        last_message_received_timestamp: gM(X.lastMessageReceivedTimestamp),
        last_message_sent_timestamp: gM(X.lastMessageSentTimestamp),
        local_flow_control_window: X.localFlowControlWindow ? {
          value: X.localFlowControlWindow
        } : null,
        remote_flow_control_window: X.remoteFlowControlWindow ? {
          value: X.remoteFlowControlWindow
        } : null
      }
    };
    B(null, {
      socket: V
    });
  }
  function q35(A, B) {
    let Q = parseInt(A.request.server_id, 10);
    let Z = tP.server.getElementByKey(Q);
    if (Z === undefined) {
      B({
        code: JY1.Status.NOT_FOUND,
        details: "No server data found for id " + Q
      });
      return;
    }
    let G = parseInt(A.request.start_socket_id, 10);
    let Y = parseInt(A.request.max_results, 10) || Bq0;
    let W = Z.getInfo().sessionChildren.sockets;
    let J = [];
    let X;
    for (X = W.lowerBound(G); !X.equals(W.end()) && J.length < Y; X = X.next()) {
      J.push(Nv1(X.pointer[1].ref));
    }
    B(null, {
      socket_ref: J,
      end: X.equals(W.end())
    });
  }
  function ONB() {
    return {
      GetChannel: D35,
      GetTopChannels: C35,
      GetServer: U35,
      GetServers: E35,
      GetSubchannel: $35,
      GetSocket: w35,
      GetServerSockets: q35
    };
  }
  var wv1 = null;
  function RNB() {
    if (wv1) {
      return wv1;
    }
    let A = HNB().loadSync;
    let B = A("channelz.proto", {
      keepCase: true,
      longs: String,
      enums: String,
      defaults: true,
      oneofs: true,
      includeDirs: [`${__dirname}/../../proto`]
    });
    wv1 = X35.loadPackageDefinition(B).grpc.channelz.v1.Channelz.service;
    return wv1;
  }
  function N35() {
    J35.registerAdminService(RNB, ONB);
  }
}