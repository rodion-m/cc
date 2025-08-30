(hE8, CnA) => {
  class NG extends Error {
    constructor(A) {
      super(A);
      this.name = "UndiciError";
      this.code = "UND_ERR";
    }
  }
  class siA extends NG {
    constructor(A) {
      super(A);
      this.name = "ConnectTimeoutError";
      this.message = A || "Connect Timeout Error";
      this.code = "UND_ERR_CONNECT_TIMEOUT";
    }
  }
  class riA extends NG {
    constructor(A) {
      super(A);
      this.name = "HeadersTimeoutError";
      this.message = A || "Headers Timeout Error";
      this.code = "UND_ERR_HEADERS_TIMEOUT";
    }
  }
  class oiA extends NG {
    constructor(A) {
      super(A);
      this.name = "HeadersOverflowError";
      this.message = A || "Headers Overflow Error";
      this.code = "UND_ERR_HEADERS_OVERFLOW";
    }
  }
  class tiA extends NG {
    constructor(A) {
      super(A);
      this.name = "BodyTimeoutError";
      this.message = A || "Body Timeout Error";
      this.code = "UND_ERR_BODY_TIMEOUT";
    }
  }
  class eiA extends NG {
    constructor(A, B, Q, Z) {
      super(A);
      this.name = "ResponseStatusCodeError";
      this.message = A || "Response Status Code Error";
      this.code = "UND_ERR_RESPONSE_STATUS_CODE";
      this.body = Z;
      this.status = B;
      this.statusCode = B;
      this.headers = Q;
    }
  }
  class AnA extends NG {
    constructor(A) {
      super(A);
      this.name = "InvalidArgumentError";
      this.message = A || "Invalid Argument Error";
      this.code = "UND_ERR_INVALID_ARG";
    }
  }
  class BnA extends NG {
    constructor(A) {
      super(A);
      this.name = "InvalidReturnValueError";
      this.message = A || "Invalid Return Value Error";
      this.code = "UND_ERR_INVALID_RETURN_VALUE";
    }
  }
  class UQ0 extends NG {
    constructor(A) {
      super(A);
      this.name = "AbortError";
      this.message = A || "The operation was aborted";
    }
  }
  class QnA extends UQ0 {
    constructor(A) {
      super(A);
      this.name = "AbortError";
      this.message = A || "Request aborted";
      this.code = "UND_ERR_ABORTED";
    }
  }
  class ZnA extends NG {
    constructor(A) {
      super(A);
      this.name = "InformationalError";
      this.message = A || "Request information";
      this.code = "UND_ERR_INFO";
    }
  }
  class GnA extends NG {
    constructor(A) {
      super(A);
      this.name = "RequestContentLengthMismatchError";
      this.message = A || "Request body length does not match content-length header";
      this.code = "UND_ERR_REQ_CONTENT_LENGTH_MISMATCH";
    }
  }
  class YnA extends NG {
    constructor(A) {
      super(A);
      this.name = "ResponseContentLengthMismatchError";
      this.message = A || "Response body length does not match content-length header";
      this.code = "UND_ERR_RES_CONTENT_LENGTH_MISMATCH";
    }
  }
  class InA extends NG {
    constructor(A) {
      super(A);
      this.name = "ClientDestroyedError";
      this.message = A || "The client is destroyed";
      this.code = "UND_ERR_DESTROYED";
    }
  }
  class WnA extends NG {
    constructor(A) {
      super(A);
      this.name = "ClientClosedError";
      this.message = A || "The client is closed";
      this.code = "UND_ERR_CLOSED";
    }
  }
  class JnA extends NG {
    constructor(A, B) {
      super(A);
      this.name = "SocketError";
      this.message = A || "Socket error";
      this.code = "UND_ERR_SOCKET";
      this.socket = B;
    }
  }
  class XnA extends NG {
    constructor(A) {
      super(A);
      this.name = "NotSupportedError";
      this.message = A || "Not supported error";
      this.code = "UND_ERR_NOT_SUPPORTED";
    }
  }
  class FnA extends NG {
    constructor(A) {
      super(A);
      this.name = "MissingUpstreamError";
      this.message = A || "No upstream has been added to the BalancedPool";
      this.code = "UND_ERR_BPL_MISSING_UPSTREAM";
    }
  }
  class VnA extends Error {
    constructor(A, B, Q) {
      super(A);
      this.name = "HTTPParserError";
      this.code = B ? `HPE_${B}` : undefined;
      this.data = Q ? Q.toString() : undefined;
    }
  }
  class KnA extends NG {
    constructor(A) {
      super(A);
      this.name = "ResponseExceededMaxSizeError";
      this.message = A || "Response content exceeded max size";
      this.code = "UND_ERR_RES_EXCEEDED_MAX_SIZE";
    }
  }
  class HnA extends NG {
    constructor(A, B, {
      headers: Q,
      data: Z
    }) {
      super(A);
      this.name = "RequestRetryError";
      this.message = A || "Request retry error";
      this.code = "UND_ERR_REQ_RETRY";
      this.statusCode = B;
      this.data = Z;
      this.headers = Q;
    }
  }
  class znA extends NG {
    constructor(A, B, {
      headers: Q,
      data: Z
    }) {
      super(A);
      this.name = "ResponseError";
      this.message = A || "Response error";
      this.code = "UND_ERR_RESPONSE";
      this.statusCode = B;
      this.data = Z;
      this.headers = Q;
    }
  }
  class DnA extends NG {
    constructor(A, B, Q) {
      super(B, {
        cause: A,
        ...(Q ?? {})
      });
      this.name = "SecureProxyConnectionError";
      this.message = B || "Secure Proxy Connection failed";
      this.code = "UND_ERR_PRX_TLS";
      this.cause = A;
    }
  }
  CnA.exports = {
    AbortError: UQ0,
    HTTPParserError: VnA,
    UndiciError: NG,
    HeadersTimeoutError: riA,
    HeadersOverflowError: oiA,
    BodyTimeoutError: tiA,
    RequestContentLengthMismatchError: GnA,
    ConnectTimeoutError: siA,
    ResponseStatusCodeError: eiA,
    InvalidArgumentError: AnA,
    InvalidReturnValueError: BnA,
    RequestAbortedError: QnA,
    ClientDestroyedError: InA,
    ClientClosedError: WnA,
    InformationalError: ZnA,
    SocketError: JnA,
    NotSupportedError: XnA,
    ResponseContentLengthMismatchError: YnA,
    BalancedPoolMissingUpstreamError: FnA,
    ResponseExceededMaxSizeError: KnA,
    RequestRetryError: HnA,
    ResponseError: znA,
    SecureProxyConnectionError: DnA
  };
}