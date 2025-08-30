(f$8, btA) => {
  var {
    Transform: fZ4
  } = X1("node:stream");
  var {
    Console: hZ4
  } = X1("node:console");
  var gZ4 = process.versions.icu ? "✅" : "Y ";
  var uZ4 = process.versions.icu ? "❌" : "N ";
  btA.exports = class A {
    constructor({
      disableColors: B
    } = {}) {
      this.transform = new fZ4({
        transform(Q, Z, G) {
          G(null, Q);
        }
      });
      this.logger = new hZ4({
        stdout: this.transform,
        inspectOptions: {
          colors: !B && true
        }
      });
    }
    format(B) {
      let Q = B.map(({
        method: Z,
        path: G,
        data: {
          statusCode: Y
        },
        persist: I,
        times: W,
        timesInvoked: J,
        origin: X
      }) => ({
        Method: Z,
        Origin: X,
        Path: G,
        "Status code": Y,
        Persistent: I ? gZ4 : uZ4,
        Invocations: J,
        Remaining: I ? Infinity : W - J
      }));
      this.logger.table(Q);
      return this.transform.read().toString();
    }
  };
}