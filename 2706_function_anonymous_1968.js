P$B => {
  Object.defineProperty(P$B, "__esModule", {
    value: true
  });
  P$B.EndpointMap = undefined;
  P$B.isTcpSubchannelAddress = pG1;
  P$B.subchannelAddressEqual = nx1;
  P$B.subchannelAddressToString = O$B;
  P$B.stringToSubchannelAddress = g65;
  P$B.endpointEqual = u65;
  P$B.endpointToString = m65;
  P$B.endpointHasAddress = R$B;
  var M$B = X1("net");
  function pG1(A) {
    return "port" in A;
  }
  function nx1(A, B) {
    if (!A && !B) {
      return true;
    }
    if (!A || !B) {
      return false;
    }
    if (pG1(A)) {
      return pG1(B) && A.host === B.host && A.port === B.port;
    } else {
      return !pG1(B) && A.path === B.path;
    }
  }
  function O$B(A) {
    if (pG1(A)) {
      if (M$B.isIPv6(A.host)) {
        return "[" + A.host + "]:" + A.port;
      } else {
        return A.host + ":" + A.port;
      }
    } else {
      return A.path;
    }
  }
  var h65 = 443;
  function g65(A, B) {
    if (M$B.isIP(A)) {
      return {
        host: A,
        port: B ?? h65
      };
    } else {
      return {
        path: A
      };
    }
  }
  function u65(A, B) {
    if (A.addresses.length !== B.addresses.length) {
      return false;
    }
    for (let Q = 0; Q < A.addresses.length; Q++) {
      if (!nx1(A.addresses[Q], B.addresses[Q])) {
        return false;
      }
    }
    return true;
  }
  function m65(A) {
    return "[" + A.addresses.map(O$B).join(", ") + "]";
  }
  function R$B(A, B) {
    for (let Q of A.addresses) {
      if (nx1(Q, B)) {
        return true;
      }
    }
    return false;
  }
  function lG1(A, B) {
    if (A.addresses.length !== B.addresses.length) {
      return false;
    }
    for (let Q of A.addresses) {
      let Z = false;
      for (let G of B.addresses) {
        if (nx1(Q, G)) {
          Z = true;
          break;
        }
      }
      if (!Z) {
        return false;
      }
    }
    return true;
  }
  class T$B {
    constructor() {
      this.map = new Set();
    }
    get size() {
      return this.map.size;
    }
    getForSubchannelAddress(A) {
      for (let B of this.map) {
        if (R$B(B.key, A)) {
          return B.value;
        }
      }
      return;
    }
    deleteMissing(A) {
      let B = [];
      for (let Q of this.map) {
        let Z = false;
        for (let G of A) {
          if (lG1(G, Q.key)) {
            Z = true;
          }
        }
        if (!Z) {
          B.push(Q.value);
          this.map.delete(Q);
        }
      }
      return B;
    }
    get(A) {
      for (let B of this.map) {
        if (lG1(A, B.key)) {
          return B.value;
        }
      }
      return;
    }
    set(A, B) {
      for (let Q of this.map) {
        if (lG1(A, Q.key)) {
          Q.value = B;
          return;
        }
      }
      this.map.add({
        key: A,
        value: B
      });
    }
    delete(A) {
      for (let B of this.map) {
        if (lG1(A, B.key)) {
          this.map.delete(B);
          return;
        }
      }
    }
    has(A) {
      for (let B of this.map) {
        if (lG1(A, B.key)) {
          return true;
        }
      }
      return false;
    }
    clear() {
      this.map.clear();
    }
    *keys() {
      for (let A of this.map) {
        yield A.key;
      }
    }
    *values() {
      for (let A of this.map) {
        yield A.value;
      }
    }
    *entries() {
      for (let A of this.map) {
        yield [A.key, A.value];
      }
    }
  }
  P$B.EndpointMap = T$B;
}