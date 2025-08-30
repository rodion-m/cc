async function AgB(A, B, Q) {
  try {
    return await GB.get(A, {
      signal: B,
      maxRedirects: 0,
      responseType: "arraybuffer",
      maxContentLength: GN5
    });
  } catch (Z) {
    if (GB.isAxiosError(Z) && Z.response && [301, 302, 307, 308].includes(Z.response.status)) {
      let G = Z.response.headers.location;
      if (!G) {
        throw new Error("Redirect missing Location header");
      }
      let Y = new URL(G, A).toString();
      if (Q(A, Y)) {
        return AgB(Y, B, Q);
      } else {
        return {
          type: "redirect",
          originalUrl: A,
          redirectUrl: Y,
          statusCode: Z.response.status
        };
      }
    }
    throw Z;
  }
}