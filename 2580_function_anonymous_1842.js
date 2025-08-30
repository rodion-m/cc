ZKB => {
  Object.defineProperty(ZKB, "__esModule", {
    value: true
  });
  ZKB.getMachineId = undefined;
  var p15 = Xx1();
  var i15 = F9();
  async function n15() {
    try {
      let B = (await p15.execAsync("ioreg -rd1 -c \"IOPlatformExpertDevice\"")).stdout.split(`
`).find(Z => Z.includes("IOPlatformUUID"));
      if (!B) {
        return;
      }
      let Q = B.split("\" = \"");
      if (Q.length === 2) {
        return Q[1].slice(0, -1);
      }
    } catch (A) {
      i15.diag.debug(`error reading machine id: ${A}`);
    }
    return;
  }
  ZKB.getMachineId = n15;
}