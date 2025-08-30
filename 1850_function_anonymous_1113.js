(Fw8, p12) => {
  var mI4 = {
    enumerable: true,
    writable: false,
    configurable: false
  };
  var dI4 = {
    CONNECTING: 0,
    OPEN: 1,
    CLOSING: 2,
    CLOSED: 3
  };
  var cI4 = {
    NOT_SENT: 0,
    PROCESSING: 1,
    SENT: 2
  };
  var lI4 = {
    CONTINUATION: 0,
    TEXT: 1,
    BINARY: 2,
    CLOSE: 8,
    PING: 9,
    PONG: 10
  };
  var pI4 = {
    INFO: 0,
    PAYLOADLENGTH_16: 2,
    PAYLOADLENGTH_64: 3,
    READ_DATA: 4
  };
  var iI4 = Buffer.allocUnsafe(0);
  var nI4 = {
    string: 1,
    typedArray: 2,
    arrayBuffer: 3,
    blob: 4
  };
  p12.exports = {
    uid: "258EAFA5-E914-47DA-95CA-C5AB0DC85B11",
    sentCloseFrameState: cI4,
    staticPropertyDescriptors: mI4,
    states: dI4,
    opcodes: lI4,
    maxUnsigned16Bit: 65535,
    parserStates: pI4,
    emptyBuffer: iI4,
    sendHints: nI4
  };
}