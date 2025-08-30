async () => {
  if (iH1 !== null) {
    return;
  }
  let A = nH1();
  try {
    let B = await Q2(A.command, [...A.args, "--version"], {
      timeout: 5000
    });
    let Q = B.code === 0 && !!B.stdout && B.stdout.startsWith("ripgrep ");
    iH1 = {
      working: Q,
      lastTested: Date.now(),
      config: A
    };
    x1(`Ripgrep first use test: ${Q ? "PASSED" : "FAILED"} (mode=${A.mode}, path=${A.command})`);
    J1("tengu_ripgrep_availability", {
      working: Q ? 1 : 0,
      using_system: A.mode === "system" ? 1 : 0
    });
  } catch (B) {
    iH1 = {
      working: false,
      lastTested: Date.now(),
      config: A
    };
    w1(B instanceof Error ? B : new Error(String(B)));
  }
}