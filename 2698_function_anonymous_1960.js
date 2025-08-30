A$B => {
  Object.defineProperty(A$B, "__esModule", {
    value: true
  });
  A$B.createChildChannelControlHelper = _45;
  A$B.registerLoadBalancerType = x45;
  A$B.registerDefaultLoadBalancerType = v45;
  A$B.createLoadBalancer = b45;
  A$B.isLoadBalancerNameRegistered = f45;
  A$B.parseLoadBalancingConfig = eEB;
  A$B.getDefaultConfig = h45;
  A$B.selectLbConfigFromList = g45;
  var y45 = I3();
  var k45 = d6();
  function _45(A, B) {
    var Q;
    var G;
    var I;
    var J;
    var F;
    return {
      createSubchannel: ((Q = B.createSubchannel) === null || Q === undefined ? undefined : Q.bind(B)) ?? A.createSubchannel.bind(A),
      updateState: ((G = B.updateState) === null || G === undefined ? undefined : G.bind(B)) ?? A.updateState.bind(A),
      requestReresolution: ((I = B.requestReresolution) === null || I === undefined ? undefined : I.bind(B)) ?? A.requestReresolution.bind(A),
      addChannelzChild: ((J = B.addChannelzChild) === null || J === undefined ? undefined : J.bind(B)) ?? A.addChannelzChild.bind(A),
      removeChannelzChild: ((F = B.removeChannelzChild) === null || F === undefined ? undefined : F.bind(B)) ?? A.removeChannelzChild.bind(A)
    };
  }
  var Av = {};
  var mG1 = null;
  function x45(A, B, Q) {
    Av[A] = {
      LoadBalancer: B,
      LoadBalancingConfig: Q
    };
  }
  function v45(A) {
    mG1 = A;
  }
  function b45(A, B) {
    let Q = A.getLoadBalancerName();
    if (Q in Av) {
      return new Av[Q].LoadBalancer(B);
    } else {
      return null;
    }
  }
  function f45(A) {
    return A in Av;
  }
  function eEB(A) {
    let B = Object.keys(A);
    if (B.length !== 1) {
      throw new Error("Provided load balancing config has multiple conflicting entries");
    }
    let Q = B[0];
    if (Q in Av) {
      try {
        return Av[Q].LoadBalancingConfig.createFromJson(A[Q]);
      } catch (Z) {
        throw new Error(`${Q}: ${Z.message}`);
      }
    } else {
      throw new Error(`Unrecognized load balancing config name ${Q}`);
    }
  }
  function h45() {
    if (!mG1) {
      throw new Error("No default load balancer type registered");
    }
    return new Av[mG1].LoadBalancingConfig();
  }
  function g45(A, B = false) {
    for (let Q of A) {
      try {
        return eEB(Q);
      } catch (Z) {
        y45.log(k45.LogVerbosity.DEBUG, "Config parsing failed with error", Z.message);
        continue;
      }
    }
    if (B) {
      if (mG1) {
        return new Av[mG1].LoadBalancingConfig();
      } else {
        return null;
      }
    } else {
      return null;
    }
  }
}