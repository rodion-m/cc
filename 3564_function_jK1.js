function jK1(A) {
  try {
    let B = String(A);
    let Q = process.platform === "win32" ? `powershell.exe -NoProfile -Command "(Get-CimInstance Win32_Process -Filter \\"ProcessId=${B}\\").ParentProcessId"` : `ps -o ppid= -p ${B}`;
    let Z = a7(Q, {
      timeout: 1000
    });
    if (Z) {
      return Z.trim();
    } else {
      return null;
    }
  } catch {
    return null;
  }
}