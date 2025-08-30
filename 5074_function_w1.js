function w1(A) {
  if (NY0) {
    return;
  }
  NY0 = true;
  try {
    if (process.env.CLAUDE_CODE_USE_BEDROCK || process.env.CLAUDE_CODE_USE_VERTEX || process.env.DISABLE_ERROR_REPORTING || process.env.CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC) {
      return;
    }
    if (I9(false)) {
      console.error(A);
    }
    let B = A.stack || A.message;
    let Q = {
      error: B,
      timestamp: new Date().toISOString()
    };
    xt0(Q);
    Ia4(Ya4(), {
      error: B
    });
  } catch {} finally {
    NY0 = false;
  }
  aM1(A);
}