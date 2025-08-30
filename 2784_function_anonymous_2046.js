$7 => {
  Object.defineProperty($7, "__esModule", {
    value: true
  });
  $7.experimental = $7.ServerInterceptingCall = $7.ResponderBuilder = $7.ServerListenerBuilder = $7.addAdminServicesToServer = $7.getChannelzHandlers = $7.getChannelzServiceDefinition = $7.InterceptorConfigurationError = $7.InterceptingCall = $7.RequesterBuilder = $7.ListenerBuilder = $7.StatusBuilder = $7.getClientChannel = $7.ServerCredentials = $7.Server = $7.setLogVerbosity = $7.setLogger = $7.load = $7.loadObject = $7.CallCredentials = $7.ChannelCredentials = $7.waitForClientReady = $7.closeClient = $7.Channel = $7.makeGenericClientConstructor = $7.makeClientConstructor = $7.loadPackageDefinition = $7.Client = $7.compressionAlgorithms = $7.propagate = $7.connectivityState = $7.status = $7.logVerbosity = $7.Metadata = $7.credentials = undefined;
  var sv1 = fx1();
  Object.defineProperty($7, "CallCredentials", {
    enumerable: true,
    get: function () {
      return sv1.CallCredentials;
    }
  });
  var yI5 = Xw0();
  Object.defineProperty($7, "Channel", {
    enumerable: true,
    get: function () {
      return yI5.ChannelImplementation;
    }
  });
  var kI5 = $q0();
  Object.defineProperty($7, "compressionAlgorithms", {
    enumerable: true,
    get: function () {
      return kI5.CompressionAlgorithms;
    }
  });
  var _I5 = ZE();
  Object.defineProperty($7, "connectivityState", {
    enumerable: true,
    get: function () {
      return _I5.ConnectivityState;
    }
  });
  var rv1 = uG1();
  Object.defineProperty($7, "ChannelCredentials", {
    enumerable: true,
    get: function () {
      return rv1.ChannelCredentials;
    }
  });
  var POB = Jw0();
  Object.defineProperty($7, "Client", {
    enumerable: true,
    get: function () {
      return POB.Client;
    }
  });
  var JN0 = d6();
  Object.defineProperty($7, "logVerbosity", {
    enumerable: true,
    get: function () {
      return JN0.LogVerbosity;
    }
  });
  Object.defineProperty($7, "status", {
    enumerable: true,
    get: function () {
      return JN0.Status;
    }
  });
  Object.defineProperty($7, "propagate", {
    enumerable: true,
    get: function () {
      return JN0.Propagate;
    }
  });
  var SOB = I3();
  var XN0 = Vw0();
  Object.defineProperty($7, "loadPackageDefinition", {
    enumerable: true,
    get: function () {
      return XN0.loadPackageDefinition;
    }
  });
  Object.defineProperty($7, "makeClientConstructor", {
    enumerable: true,
    get: function () {
      return XN0.makeClientConstructor;
    }
  });
  Object.defineProperty($7, "makeGenericClientConstructor", {
    enumerable: true,
    get: function () {
      return XN0.makeClientConstructor;
    }
  });
  var xI5 = CF();
  Object.defineProperty($7, "Metadata", {
    enumerable: true,
    get: function () {
      return xI5.Metadata;
    }
  });
  var vI5 = xMB();
  Object.defineProperty($7, "Server", {
    enumerable: true,
    get: function () {
      return vI5.Server;
    }
  });
  var bI5 = gv1();
  Object.defineProperty($7, "ServerCredentials", {
    enumerable: true,
    get: function () {
      return bI5.ServerCredentials;
    }
  });
  var fI5 = hMB();
  Object.defineProperty($7, "StatusBuilder", {
    enumerable: true,
    get: function () {
      return fI5.StatusBuilder;
    }
  });
  $7.credentials = {
    combineChannelCredentials: (A, ...B) => {
      return B.reduce((Q, Z) => Q.compose(Z), A);
    },
    combineCallCredentials: (A, ...B) => {
      return B.reduce((Q, Z) => Q.compose(Z), A);
    },
    createInsecure: rv1.ChannelCredentials.createInsecure,
    createSsl: rv1.ChannelCredentials.createSsl,
    createFromSecureContext: rv1.ChannelCredentials.createFromSecureContext,
    createFromMetadataGenerator: sv1.CallCredentials.createFromMetadataGenerator,
    createFromGoogleCredential: sv1.CallCredentials.createFromGoogleCredential,
    createEmpty: sv1.CallCredentials.createEmpty
  };
  var hI5 = A => A.close();
  $7.closeClient = hI5;
  var gI5 = (A, B, Q) => A.waitForReady(B, Q);
  $7.waitForClientReady = gI5;
  var uI5 = (A, B) => {
    throw new Error("Not available in this library. Use @grpc/proto-loader and loadPackageDefinition instead");
  };
  $7.loadObject = uI5;
  var mI5 = (A, B, Q) => {
    throw new Error("Not available in this library. Use @grpc/proto-loader and loadPackageDefinition instead");
  };
  $7.load = mI5;
  var dI5 = A => {
    SOB.setLogger(A);
  };
  $7.setLogger = dI5;
  var cI5 = A => {
    SOB.setLoggerVerbosity(A);
  };
  $7.setLogVerbosity = cI5;
  var lI5 = A => {
    return POB.Client.prototype.getChannel.call(A);
  };
  $7.getClientChannel = lI5;
  var ov1 = Iw0();
  Object.defineProperty($7, "ListenerBuilder", {
    enumerable: true,
    get: function () {
      return ov1.ListenerBuilder;
    }
  });
  Object.defineProperty($7, "RequesterBuilder", {
    enumerable: true,
    get: function () {
      return ov1.RequesterBuilder;
    }
  });
  Object.defineProperty($7, "InterceptingCall", {
    enumerable: true,
    get: function () {
      return ov1.InterceptingCall;
    }
  });
  Object.defineProperty($7, "InterceptorConfigurationError", {
    enumerable: true,
    get: function () {
      return ov1.InterceptorConfigurationError;
    }
  });
  var jOB = am();
  Object.defineProperty($7, "getChannelzServiceDefinition", {
    enumerable: true,
    get: function () {
      return jOB.getChannelzServiceDefinition;
    }
  });
  Object.defineProperty($7, "getChannelzHandlers", {
    enumerable: true,
    get: function () {
      return jOB.getChannelzHandlers;
    }
  });
  var pI5 = ax1();
  Object.defineProperty($7, "addAdminServicesToServer", {
    enumerable: true,
    get: function () {
      return pI5.addAdminServicesToServer;
    }
  });
  var FN0 = uq0();
  Object.defineProperty($7, "ServerListenerBuilder", {
    enumerable: true,
    get: function () {
      return FN0.ServerListenerBuilder;
    }
  });
  Object.defineProperty($7, "ResponderBuilder", {
    enumerable: true,
    get: function () {
      return FN0.ResponderBuilder;
    }
  });
  Object.defineProperty($7, "ServerInterceptingCall", {
    enumerable: true,
    get: function () {
      return FN0.ServerInterceptingCall;
    }
  });
  var iI5 = aq0();
  $7.experimental = iI5;
  var nI5 = Xq0();
  var aI5 = IOB();
  var sI5 = KOB();
  var rI5 = cv1();
  var oI5 = $OB();
  var tI5 = TOB();
  var eI5 = am();
  (() => {
    nI5.setup();
    aI5.setup();
    sI5.setup();
    rI5.setup();
    oI5.setup();
    tI5.setup();
    eI5.setup();
  })();
}