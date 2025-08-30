(P_8, KR2) => {
  var FR2 = ["nodebuffer", "arraybuffer", "fragments"];
  var VR2 = typeof Blob !== "undefined";
  if (VR2) {
    FR2.push("blob");
  }
  KR2.exports = {
    BINARY_TYPES: FR2,
    EMPTY_BUFFER: Buffer.alloc(0),
    GUID: "258EAFA5-E914-47DA-95CA-C5AB0DC85B11",
    hasBlob: VR2,
    kForOnEventAttribute: Symbol("kIsForOnEventAttribute"),
    kListener: Symbol("kListener"),
    kStatusCode: Symbol("status-code"),
    kWebSocket: Symbol("websocket"),
    NOOP: () => {}
  };
}