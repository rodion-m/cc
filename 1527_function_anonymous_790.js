hHA => {
  Object.defineProperty(hHA, "__esModule", {
    value: true
  });
  hHA.isBlob = hHA.isReadableStream = undefined;
  var uX9 = A => {
    return typeof ReadableStream === "function" && (A?.constructor?.name === ReadableStream.name || A instanceof ReadableStream);
  };
  hHA.isReadableStream = uX9;
  var mX9 = A => {
    return typeof Blob === "function" && (A?.constructor?.name === Blob.name || A instanceof Blob);
  };
  hHA.isBlob = mX9;
}