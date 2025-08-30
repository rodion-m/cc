UKB => {
  Object.defineProperty(UKB, "__esModule", {
    value: true
  });
  UKB.getMachineId = undefined;
  var Z05 = F9();
  async function G05() {
    Z05.diag.debug("could not read machine-id: unsupported platform");
    return;
  }
  UKB.getMachineId = G05;
}