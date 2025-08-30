(cf8, Gj2) => {
  var XB6 = X1("node:events");
  var iR1 = fR1();
  var LU = dL();
  var {
    runtimePlatformArch: FB6
  } = DW0();
  var IV = I71();
  var Qj2 = FB6();
  var PW0 = IV.libvipsVersion();
  var g_ = IV.format();
  g_.heif.output.alias = ["avif", "heic"];
  g_.jpeg.output.alias = ["jpe", "jpg"];
  g_.tiff.output.alias = ["tif"];
  g_.jp2k.output.alias = ["j2c", "j2k", "jp2", "jpx"];
  var VB6 = {
    nearest: "nearest",
    bilinear: "bilinear",
    bicubic: "bicubic",
    locallyBoundedBicubic: "lbb",
    nohalo: "nohalo",
    vertexSplitQuadraticBasisSpline: "vsqbs"
  };
  var lo = {
    vips: PW0.semver
  };
  if (!PW0.isGlobal) {
    if (!PW0.isWasm) {
      try {
        lo = X1(`@img/sharp-${Qj2}/versions`);
      } catch (A) {
        try {
          lo = X1(`@img/sharp-libvips-${Qj2}/versions`);
        } catch (B) {}
      }
    } else {
      try {
        lo = (() => {
          throw new Error("Cannot require module @img/sharp-wasm32/versions");
        })();
      } catch (A) {}
    }
  }
  lo.sharp = HW0().version;
  if (lo.heif && g_.heif) {
    g_.heif.input.fileSuffix = [".avif"];
    g_.heif.output.alias = ["avif"];
  }
  function Zj2(A) {
    if (LU.bool(A)) {
      if (A) {
        return IV.cache(50, 20, 100);
      } else {
        return IV.cache(0, 0, 0);
      }
    } else if (LU.object(A)) {
      return IV.cache(A.memory, A.files, A.items);
    } else {
      return IV.cache();
    }
  }
  Zj2(true);
  function KB6(A) {
    return IV.concurrency(LU.integer(A) ? A : null);
  }
  if (iR1.familySync() === iR1.GLIBC && !IV._isUsingJemalloc()) {
    IV.concurrency(1);
  } else if (iR1.familySync() === iR1.MUSL && IV.concurrency() === 1024) {
    IV.concurrency(X1("node:os").availableParallelism());
  }
  var HB6 = new XB6.EventEmitter();
  function zB6() {
    return IV.counters();
  }
  function DB6(A) {
    return IV.simd(LU.bool(A) ? A : null);
  }
  function CB6(A) {
    if (LU.object(A)) {
      if (Array.isArray(A.operation) && A.operation.every(LU.string)) {
        IV.block(A.operation, true);
      } else {
        throw LU.invalidParameterError("operation", "Array<string>", A.operation);
      }
    } else {
      throw LU.invalidParameterError("options", "object", A);
    }
  }
  function UB6(A) {
    if (LU.object(A)) {
      if (Array.isArray(A.operation) && A.operation.every(LU.string)) {
        IV.block(A.operation, false);
      } else {
        throw LU.invalidParameterError("operation", "Array<string>", A.operation);
      }
    } else {
      throw LU.invalidParameterError("options", "object", A);
    }
  }
  Gj2.exports = function (A) {
    A.cache = Zj2;
    A.concurrency = KB6;
    A.counters = zB6;
    A.simd = DB6;
    A.format = g_;
    A.interpolators = VB6;
    A.versions = lo;
    A.queue = HB6;
    A.block = CB6;
    A.unblock = UB6;
  };
}