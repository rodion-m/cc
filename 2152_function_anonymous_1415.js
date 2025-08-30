(Lf8, XS2) => {
  var {
    spawnSync: hR1
  } = X1("node:child_process");
  var {
    createHash: o06
  } = X1("node:crypto");
  var ZS2 = fY0();
  var t06 = M81();
  var e06 = qo();
  var AS2 = fR1();
  var {
    config: AA6,
    engines: BS2,
    optionalDependencies: BA6
  } = HW0();
  var QA6 = process.env.npm_package_config_libvips || AA6.libvips;
  var GS2 = ZS2(QA6).version;
  var ZA6 = ["darwin-arm64", "darwin-x64", "linux-arm", "linux-arm64", "linux-s390x", "linux-x64", "linuxmusl-arm64", "linuxmusl-x64", "win32-ia32", "win32-x64"];
  var gR1 = {
    encoding: "utf8",
    shell: true
  };
  var GA6 = A => {
    if (A instanceof Error) {
      console.error(`sharp: Installation error: ${A.message}`);
    } else {
      console.log(`sharp: ${A}`);
    }
  };
  var YS2 = () => AS2.isNonGlibcLinuxSync() ? AS2.familySync() : "";
  var YA6 = () => `${process.platform}${YS2()}-${process.arch}`;
  var go = () => {
    if (IS2()) {
      return "wasm32";
    }
    let {
      npm_config_arch: A,
      npm_config_platform: B,
      npm_config_libc: Q
    } = process.env;
    let Z = typeof Q === "string" ? Q : YS2();
    return `${B || process.platform}${Z}-${A || process.arch}`;
  };
  var IA6 = () => {
    try {
      return X1(`@img/sharp-libvips-dev-${go()}/include`);
    } catch {
      try {
        return (() => {
          throw new Error("Cannot require module @img/sharp-libvips-dev/include");
        })();
      } catch {}
    }
    return "";
  };
  var WA6 = () => {
    try {
      return (() => {
        throw new Error("Cannot require module @img/sharp-libvips-dev/cplusplus");
      })();
    } catch {}
    return "";
  };
  var JA6 = () => {
    try {
      return X1(`@img/sharp-libvips-dev-${go()}/lib`);
    } catch {
      try {
        return X1(`@img/sharp-libvips-${go()}/lib`);
      } catch {}
    }
    return "";
  };
  var XA6 = () => {
    if (process.release?.name === "node" && process.versions) {
      if (!e06(process.versions.node, BS2.node)) {
        return {
          found: process.versions.node,
          expected: BS2.node
        };
      }
    }
  };
  var IS2 = () => {
    let {
      CC: A
    } = process.env;
    return Boolean(A && A.endsWith("/emcc"));
  };
  var FA6 = () => {
    if (process.platform === "darwin" && process.arch === "x64") {
      return (hR1("sysctl sysctl.proc_translated", gR1).stdout || "").trim() === "sysctl.proc_translated: 1";
    }
    return false;
  };
  var QS2 = A => o06("sha512").update(A).digest("hex");
  var VA6 = () => {
    try {
      let A = QS2(`imgsharp-libvips-${go()}`);
      let B = ZS2(BA6[`@img/sharp-libvips-${go()}`]).version;
      return QS2(`${A}npm:${B}`).slice(0, 10);
    } catch {}
    return "";
  };
  var KA6 = () => hR1(`node-gyp rebuild --directory=src ${IS2() ? "--nodedir=emscripten" : ""}`, {
    ...gR1,
    stdio: "inherit"
  }).status;
  var WS2 = () => {
    if (process.platform !== "win32") {
      return (hR1("pkg-config --modversion vips-cpp", {
        ...gR1,
        env: {
          ...process.env,
          PKG_CONFIG_PATH: JS2()
        }
      }).stdout || "").trim();
    } else {
      return "";
    }
  };
  var JS2 = () => {
    if (process.platform !== "win32") {
      return [(hR1("which brew >/dev/null 2>&1 && brew environment --plain | grep PKG_CONFIG_LIBDIR | cut -d\" \" -f2", gR1).stdout || "").trim(), process.env.PKG_CONFIG_PATH, "/usr/local/lib/pkgconfig", "/usr/lib/pkgconfig", "/usr/local/libdata/pkgconfig", "/usr/libdata/pkgconfig"].filter(Boolean).join(":");
    } else {
      return "";
    }
  };
  var zW0 = (A, B, Q) => {
    if (Q) {
      Q(`Detected ${B}, skipping search for globally-installed libvips`);
    }
    return A;
  };
  var HA6 = A => {
    if (Boolean(process.env.SHARP_IGNORE_GLOBAL_LIBVIPS) === true) {
      return zW0(false, "SHARP_IGNORE_GLOBAL_LIBVIPS", A);
    }
    if (Boolean(process.env.SHARP_FORCE_GLOBAL_LIBVIPS) === true) {
      return zW0(true, "SHARP_FORCE_GLOBAL_LIBVIPS", A);
    }
    if (FA6()) {
      return zW0(false, "Rosetta", A);
    }
    let B = WS2();
    return !!B && t06(B, GS2);
  };
  XS2.exports = {
    minimumLibvipsVersion: GS2,
    prebuiltPlatforms: ZA6,
    buildPlatformArch: go,
    buildSharpLibvipsIncludeDir: IA6,
    buildSharpLibvipsCPlusPlusDir: WA6,
    buildSharpLibvipsLibDir: JA6,
    isUnsupportedNodeRuntime: XA6,
    runtimePlatformArch: YA6,
    log: GA6,
    yarnLocator: VA6,
    spawnRebuild: KA6,
    globalLibvipsVersion: WS2,
    pkgConfigPath: JS2,
    useGlobalLibvips: HA6
  };
}