(Of8, VS2) => {
  var {
    familySync: zA6,
    versionSync: DA6
  } = fR1();
  var {
    runtimePlatformArch: CA6,
    isUnsupportedNodeRuntime: FS2,
    prebuiltPlatforms: UA6,
    minimumLibvipsVersion: EA6
  } = DW0();
  var $u = CA6();
  var $A6 = [`../src/build/Release/sharp-${$u}.node`, "../src/build/Release/sharp-wasm32.node", `@img/sharp-${$u}/sharp.node`, "@img/sharp-wasm32/sharp.node"];
  var CW0;
  var uR1 = [];
  for (let A of $A6) {
    try {
      CW0 = X1(A);
      break;
    } catch (B) {
      uR1.push(B);
    }
  }
  if (CW0) {
    VS2.exports = CW0;
  } else {
    let [A, B, Q] = ["linux", "darwin", "win32"].map(Y => $u.startsWith(Y));
    let Z = [`Could not load the "sharp" module using the ${$u} runtime`];
    uR1.forEach(Y => {
      if (Y.code !== "MODULE_NOT_FOUND") {
        Z.push(`${Y.code}: ${Y.message}`);
      }
    });
    let G = uR1.map(Y => Y.message).join(" ");
    Z.push("Possible solutions:");
    if (FS2()) {
      let {
        found: Y,
        expected: I
      } = FS2();
      Z.push("- Please upgrade Node.js:", `    Found ${Y}`, `    Requires ${I}`);
    } else if (UA6.includes($u)) {
      let [Y, I] = $u.split("-");
      let W = Y.endsWith("musl") ? " --libc=musl" : "";
      Z.push("- Ensure optional dependencies can be installed:", "    npm install --include=optional sharp", "- Ensure your package manager supports multi-platform installation:", "    See https://sharp.pixelplumbing.com/install#cross-platform", "- Add platform-specific dependencies:", `    npm install --os=${Y.replace("musl", "")}${W} --cpu=${I} sharp`);
    } else {
      Z.push(`- Manually install libvips >= ${EA6}`, "- Add experimental WebAssembly-based dependencies:", "    npm install --cpu=wasm32 sharp", "    npm install @img/sharp-wasm32");
    }
    if (A && /(symbol not found|CXXABI_)/i.test(G)) {
      try {
        let {
          config: Y
        } = X1(`@img/sharp-libvips-${$u}/package`);
        let I = `${zA6()} ${DA6()}`;
        let W = `${Y.musl ? "musl" : "glibc"} ${Y.musl || Y.glibc}`;
        Z.push("- Update your OS:", `    Found ${I}`, `    Requires ${W}`);
      } catch (Y) {}
    }
    if (A && /\/snap\/core[0-9]{2}/.test(G)) {
      Z.push("- Remove the Node.js Snap, which does not support native modules", "    snap remove node");
    }
    if (B && /Incompatible library version/.test(G)) {
      Z.push("- Update Homebrew:", "    brew update && brew upgrade vips");
    }
    if (uR1.some(Y => Y.code === "ERR_DLOPEN_DISABLED")) {
      Z.push("- Run Node.js without using the --no-addons flag");
    }
    if (Q && /The specified procedure could not be found/.test(G)) {
      Z.push("- Using the canvas package on Windows?", "    See https://sharp.pixelplumbing.com/install#canvas-and-windows", "- Check for outdated versions of sharp in the dependency tree:", "    npm ls sharp");
    }
    Z.push("- Consult the installation documentation:", "    See https://sharp.pixelplumbing.com/install");
    throw new Error(Z.join(`
`));
  }
}