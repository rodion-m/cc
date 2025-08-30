zKB => {
  Object.defineProperty(zKB, "__esModule", {
    value: true
  });
  zKB.getMachineId = undefined;
  var HKB = X1("process");
  var A05 = Xx1();
  var B05 = F9();
  async function Q05() {
    let B = "%windir%\\System32\\REG.exe";
    if (HKB.arch === "ia32" && "PROCESSOR_ARCHITEW6432" in HKB.env) {
      B = "%windir%\\sysnative\\cmd.exe /c " + B;
    }
    try {
      let Z = (await A05.execAsync(`${B} QUERY HKEY_LOCAL_MACHINE\\SOFTWARE\\Microsoft\\Cryptography /v MachineGuid`)).stdout.split("REG_SZ");
      if (Z.length === 2) {
        return Z[1].trim();
      }
    } catch (Q) {
      B05.diag.debug(`error reading machine id: ${Q}`);
    }
    return;
  }
  zKB.getMachineId = Q05;
}