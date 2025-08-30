eC5 => {
  var qxB = $V0();
  var sC5 = wxB();
  eC5.build = tC5;
  function rC5(A) {
    function B(Q) {
      if (Q < 10) {
        return "0" + Q;
      } else {
        return Q;
      }
    }
    return A.getUTCFullYear() + "-" + B(A.getUTCMonth() + 1) + "-" + B(A.getUTCDate()) + "T" + B(A.getUTCHours()) + ":" + B(A.getUTCMinutes()) + ":" + B(A.getUTCSeconds()) + "Z";
  }
  var oC5 = Object.prototype.toString;
  function NxB(A) {
    var B = oC5.call(A).match(/\[object (.*)\]/);
    if (B) {
      return B[1];
    } else {
      return B;
    }
  }
  function tC5(A, B) {
    var Q = {
      version: "1.0",
      encoding: "UTF-8"
    };
    var Z = {
      pubid: "-//Apple//DTD PLIST 1.0//EN",
      sysid: "http://www.apple.com/DTDs/PropertyList-1.0.dtd"
    };
    var G = sC5.create("plist");
    G.dec(Q.version, Q.encoding, Q.standalone);
    G.dtd(Z.pubid, Z.sysid);
    G.att("version", "1.0");
    rM0(A, G);
    if (!B) {
      B = {};
    }
    B.pretty = B.pretty !== false;
    return G.end(B);
  }
  function rM0(A, B) {
    var Q;
    var Z;
    var G;
    var Y = NxB(A);
    if (Y == "Undefined") {
      return;
    } else if (Array.isArray(A)) {
      B = B.ele("array");
      for (Z = 0; Z < A.length; Z++) {
        rM0(A[Z], B);
      }
    } else if (Buffer.isBuffer(A)) {
      B.ele("data").raw(A.toString("base64"));
    } else if (Y == "Object") {
      B = B.ele("dict");
      for (G in A) {
        if (A.hasOwnProperty(G)) {
          B.ele("key").txt(G);
          rM0(A[G], B);
        }
      }
    } else if (Y == "Number") {
      Q = A % 1 === 0 ? "integer" : "real";
      B.ele(Q).txt(A.toString());
    } else if (Y == "BigInt") {
      B.ele("integer").txt(A);
    } else if (Y == "Date") {
      B.ele("date").txt(rC5(new Date(A)));
    } else if (Y == "Boolean") {
      B.ele(A ? "true" : "false");
    } else if (Y == "String") {
      B.ele("string").txt(A);
    } else if (Y == "ArrayBuffer") {
      B.ele("data").raw(qxB.fromByteArray(A));
    } else if (A && A.buffer && NxB(A.buffer) == "ArrayBuffer") {
      B.ele("data").raw(qxB.fromByteArray(new Uint8Array(A.buffer), B));
    } else if (Y === "Null") {
      B.ele("null").txt("");
    }
  }
}