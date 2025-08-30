bKB => {
  Object.defineProperty(bKB, "__esModule", {
    value: true
  });
  bKB.processDetector = undefined;
  var K05 = F9();
  var iP = lP();
  var H05 = X1("os");
  class vKB {
    detect(A) {
      let B = {
        [iP.SEMRESATTRS_PROCESS_PID]: process.pid,
        [iP.SEMRESATTRS_PROCESS_EXECUTABLE_NAME]: process.title,
        [iP.SEMRESATTRS_PROCESS_EXECUTABLE_PATH]: process.execPath,
        [iP.SEMRESATTRS_PROCESS_COMMAND_ARGS]: [process.argv[0], ...process.execArgv, ...process.argv.slice(1)],
        [iP.SEMRESATTRS_PROCESS_RUNTIME_VERSION]: process.versions.node,
        [iP.SEMRESATTRS_PROCESS_RUNTIME_NAME]: "nodejs",
        [iP.SEMRESATTRS_PROCESS_RUNTIME_DESCRIPTION]: "Node.js"
      };
      if (process.argv.length > 1) {
        B[iP.SEMRESATTRS_PROCESS_COMMAND] = process.argv[1];
      }
      try {
        let Q = H05.userInfo();
        B[iP.SEMRESATTRS_PROCESS_OWNER] = Q.username;
      } catch (Q) {
        K05.diag.debug(`error obtaining process owner: ${Q}`);
      }
      return {
        attributes: B
      };
    }
  }
  bKB.processDetector = new vKB();
}