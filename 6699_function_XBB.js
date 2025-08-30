async function XBB(A) {
  await A.notification({
    method: "ide_connected",
    params: {
      pid: process.pid
    }
  });
}