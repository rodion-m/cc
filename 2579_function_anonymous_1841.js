BKB => {
  Object.defineProperty(BKB, "__esModule", {
    value: true
  });
  BKB.execAsync = undefined;
  var c15 = X1("child_process");
  var l15 = X1("util");
  BKB.execAsync = l15.promisify(c15.exec);
}