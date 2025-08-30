async function UpB(A) {
  let B = await $P0();
  if (B.size > 0) {
    J1("tengu_teleport_errors_detected", {
      error_types: Array.from(B).join(","),
      errors_ignored: Array.from(A || []).join(",")
    });
    await new Promise(Q => {
      let {
        unmount: Z
      } = K5(yW1.default.createElement(h7, null, yW1.default.createElement(fg1, {
        errorsToIgnore: A,
        onComplete: () => {
          J1("tengu_teleport_errors_resolved", {
            error_types: Array.from(B).join(",")
          });
          Z();
          Q();
        }
      })), {
        exitOnCtrlC: false
      });
    });
  }
}