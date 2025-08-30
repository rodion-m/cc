class CP0 extends PW1 {
  url;
  transport;
  inputStream;
  constructor(A, B) {
    let Q = new hP5({
      encoding: "utf8"
    });
    super(Q);
    this.inputStream = Q;
    this.url = new fP5(A);
    let Z = {};
    let G = Y91();
    if (G) {
      Z.Authorization = `Bearer ${G}`;
    }
    this.transport = QpB(this.url, Z);
    this.transport.setOnData(Y => {
      this.inputStream.write(Y);
    });
    this.transport.connect();
    FM(() => this.close());
    if (B) {
      let Y = this.inputStream;
      (async () => {
        for await (let I of B) {
          Y.write(`${I}
`);
        }
      })();
    }
  }
  write(A) {
    this.transport.write(A);
  }
  close() {
    this.transport.close();
    this.inputStream.end();
  }
}