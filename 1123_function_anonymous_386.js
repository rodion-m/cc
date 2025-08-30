i1A => {
  Object.defineProperty(i1A, "__esModule", {
    value: true
  });
  i1A.isAsyncIterable = undefined;
  var OgQ = g8();
  function RgQ(A) {
    return Symbol.asyncIterator && OgQ.isFunction(A?.[Symbol.asyncIterator]);
  }
  i1A.isAsyncIterable = RgQ;
}