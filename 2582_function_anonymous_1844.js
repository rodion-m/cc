FKB => {
  Object.defineProperty(FKB, "__esModule", {
    value: true
  });
  FKB.getMachineId = undefined;
  var o15 = X1("fs");
  var t15 = Xx1();
  var XKB = F9();
  async function e15() {
    try {
      return (await o15.promises.readFile("/etc/hostid", {
        encoding: "utf8"
      })).trim();
    } catch (A) {
      XKB.diag.debug(`error reading machine id: ${A}`);
    }
    try {
      return (await t15.execAsync("kenv -q smbios.system.uuid")).stdout.trim();
    } catch (A) {
      XKB.diag.debug(`error reading machine id: ${A}`);
    }
    return;
  }
  FKB.getMachineId = e15;
}