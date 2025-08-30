a1A => {
  Object.defineProperty(a1A, "__esModule", {
    value: true
  });
  a1A.createInvalidObservableTypeError = undefined;
  function TgQ(A) {
    return new TypeError("You provided " + (A !== null && typeof A === "object" ? "an invalid object" : "'" + A + "'") + " where a stream was expected. You can provide an Observable, Promise, ReadableStream, Array, AsyncIterable, or Iterable.");
  }
  a1A.createInvalidObservableTypeError = TgQ;
}