async *call({
    url: A,
    prompt: B
  }, {
    abortController: Q,
    options: {
      isNonInteractiveSession: Z
    }
  }) {
    let G = Date.now();
    let Y = await BgB(A, Q);
    if ("type" in Y && Y.type === "redirect") {
      let K = Y.statusCode === 301 ? "Moved Permanently" : Y.statusCode === 308 ? "Permanent Redirect" : Y.statusCode === 307 ? "Temporary Redirect" : "Found";
      let H = `REDIRECT DETECTED: The URL redirects to a different host.

Original URL: ${Y.originalUrl}
Redirect URL: ${Y.redirectUrl}
Status: ${Y.statusCode} ${K}

To complete your request, I need to fetch content from the redirected URL. Please use WebFetch again with these parameters:
- url: "${Y.redirectUrl}"
- prompt: "${B}"`;
      yield {
        type: "result",
        data: {
          bytes: Buffer.byteLength(H),
          code: Y.statusCode,
          codeText: K,
          result: H,
          durationMs: Date.now() - G,
          url: A
        }
      };
      return;
    }
    let {
      content: I,
      bytes: W,
      code: J,
      codeText: X
    } = Y;
    let F = await QgB(B, I, Q.signal, Z);
    yield {
      type: "result",
      data: {
        bytes: W,
        code: J,
        codeText: X,
        result: F,
        durationMs: Date.now() - G,
        url: A
      }
    };
  }