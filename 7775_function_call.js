async *call({
    shell_id: A
  }) {
    let B = UZ1(A);
    if (B.status !== "running") {
      yield {
        type: "result",
        data: {
          success: false,
          message: `Shell ${A} is not running (status: ${B.status})`,
          shell_id: A
        }
      };
      return;
    }
    let Q = wy1(A);
    yield {
      type: "result",
      data: {
        success: Q,
        message: Q ? `Successfully killed shell: ${A} (${B.command})` : `Failed to kill shell: ${A}`,
        shell_id: A
      }
    };
  }