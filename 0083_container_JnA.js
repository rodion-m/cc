class JnA extends NG {
    constructor(A, B) {
      super(A);
      this.name = "SocketError";
      this.message = A || "Socket error";
      this.code = "UND_ERR_SOCKET";
      this.socket = B;
    }
  }