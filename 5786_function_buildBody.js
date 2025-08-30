buildBody({
    options: {
      body: A,
      headers: B
    }
  }) {
    if (!A) {
      return {
        bodyHeaders: undefined,
        body: undefined
      };
    }
    let Q = I8([B]);
    if (ArrayBuffer.isView(A) || A instanceof ArrayBuffer || A instanceof DataView || typeof A === "string" && Q.values.has("content-type") || A instanceof Blob || A instanceof FormData || A instanceof URLSearchParams || globalThis.ReadableStream && A instanceof globalThis.ReadableStream) {
      return {
        bodyHeaders: undefined,
        body: A
      };
    } else if (typeof A === "object" && (Symbol.asyncIterator in A || Symbol.iterator in A && "next" in A && typeof A.next === "function")) {
      return {
        bodyHeaders: undefined,
        body: HT1(A)
      };
    } else {
      return kA(this, vT1, "f").call(this, {
        body: A,
        headers: Q
      });
    }
  }