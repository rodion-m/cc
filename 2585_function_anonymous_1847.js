wKB => {
  Object.defineProperty(wKB, "__esModule", {
    value: true
  });
  wKB.getMachineId = undefined;
  var Y05 = X1("process");
  var oe;
  wKB.getMachineId = oe;
  switch (Y05.platform) {
    case "darwin":
      wKB.getMachineId = oe = YKB().getMachineId;
      break;
    case "linux":
      wKB.getMachineId = oe = JKB().getMachineId;
      break;
    case "freebsd":
      wKB.getMachineId = oe = KKB().getMachineId;
      break;
    case "win32":
      wKB.getMachineId = oe = CKB().getMachineId;
      break;
    default:
      wKB.getMachineId = oe = $KB().getMachineId;
  }
}