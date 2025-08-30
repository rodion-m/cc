IKB => {
  Object.defineProperty(IKB, "__esModule", {
    value: true
  });
  IKB.getMachineId = undefined;
  var a15 = X1("fs");
  var s15 = F9();
  async function r15() {
    let A = ["/etc/machine-id", "/var/lib/dbus/machine-id"];
    for (let B of A) {
      try {
        return (await a15.promises.readFile(B, {
          encoding: "utf8"
        })).trim();
      } catch (Q) {
        s15.diag.debug(`error reading machine id: ${Q}`);
      }
    }
    return;
  }
  IKB.getMachineId = r15;
}