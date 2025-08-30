() => {
  if (FH1(process.env.USE_BUILTIN_RIPGREP)) {
    let {
      cmd: Z
    } = S8A.findActualExecutable("rg", []);
    if (Z !== "rg") {
      return {
        mode: "system",
        command: Z,
        args: []
      };
    }
  }
  if (RK()) {
    return {
      mode: "builtin",
      command: process.execPath,
      args: ["--ripgrep"]
    };
  }
  let B = Xi.resolve(Z99, "vendor", "ripgrep");
  return {
    mode: "builtin",
    command: process.platform === "win32" ? Xi.resolve(B, "x64-win32", "rg.exe") : Xi.resolve(B, `${process.arch}-${process.platform}`, "rg"),
    args: []
  };
}