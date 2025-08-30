() => {
  let A = new gc2.EventStreamMarshaller({
    utf8Encoder: MF0,
    utf8Decoder: hc2
  });
  return {
    base64Decoder: vS1.fromBase64,
    base64Encoder: vS1.toBase64,
    utf8Decoder: hc2,
    utf8Encoder: MF0,
    eventStreamMarshaller: A,
    streamCollector: uc2.streamCollector
  };
}