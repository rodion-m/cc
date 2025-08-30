() => {
  var _scriptName = import.meta.url;
  return async function (moduleArg = {}) {
    var moduleRtn;
    var Module = moduleArg;
    var readyPromiseResolve;
    var readyPromiseReject;
    var readyPromise = new Promise((A, B) => {
      readyPromiseResolve = A;
      readyPromiseReject = B;
    });
    var ENVIRONMENT_IS_WEB = typeof window == "object";
    var ENVIRONMENT_IS_WORKER = typeof WorkerGlobalScope != "undefined";
    var ENVIRONMENT_IS_NODE = typeof process == "object" && typeof process.versions == "object" && typeof process.versions.node == "string" && process.type != "renderer";
    var ENVIRONMENT_IS_SHELL = !ENVIRONMENT_IS_WEB && !ENVIRONMENT_IS_NODE && !ENVIRONMENT_IS_WORKER;
    if (ENVIRONMENT_IS_NODE) {
      let {
        createRequire: A
      } = await import("module");
      var require = A(import.meta.url);
    }
    Module.currentQueryProgressCallback = null;
    Module.currentProgressCallback = null;
    Module.currentLogCallback = null;
    Module.currentParseCallback = null;
    var moduleOverrides = Object.assign({}, Module);
    var arguments_ = [];
    var thisProgram = "./this.program";
    var quit_ = p0((A, B) => {
      throw B;
    }, "quit_");
    var scriptDirectory = "";
    function locateFile(A) {
      if (Module.locateFile) {
        return Module.locateFile(A, scriptDirectory);
      }
      return scriptDirectory + A;
    }
    p0(locateFile, "locateFile");
    var readAsync;
    var readBinary;
    if (ENVIRONMENT_IS_NODE) {
      var fs = require("fs");
      var nodePath = require("path");
      if (!import.meta.url.startsWith("data:")) {
        scriptDirectory = nodePath.dirname(require("url").fileURLToPath(import.meta.url)) + "/";
      }
      readBinary = p0(A => {
        A = isFileURI(A) ? new URL(A) : A;
        var B = fs.readFileSync(A);
        return B;
      }, "readBinary");
      readAsync = p0(async (A, B = true) => {
        A = isFileURI(A) ? new URL(A) : A;
        var Q = fs.readFileSync(A, B ? undefined : "utf8");
        return Q;
      }, "readAsync");
      if (!Module.thisProgram && process.argv.length > 1) {
        thisProgram = process.argv[1].replace(/\\/g, "/");
      }
      arguments_ = process.argv.slice(2);
      quit_ = p0((A, B) => {
        process.exitCode = A;
        throw B;
      }, "quit_");
    } else if (ENVIRONMENT_IS_WEB || ENVIRONMENT_IS_WORKER) {
      if (ENVIRONMENT_IS_WORKER) {
        scriptDirectory = self.location.href;
      } else if (typeof document != "undefined" && document.currentScript) {
        scriptDirectory = document.currentScript.src;
      }
      if (_scriptName) {
        scriptDirectory = _scriptName;
      }
      if (scriptDirectory.startsWith("blob:")) {
        scriptDirectory = "";
      } else {
        scriptDirectory = scriptDirectory.slice(0, scriptDirectory.replace(/[?#].*/, "").lastIndexOf("/") + 1);
      }
      {
        if (ENVIRONMENT_IS_WORKER) {
          readBinary = p0(A => {
            var B = new XMLHttpRequest();
            B.open("GET", A, false);
            B.responseType = "arraybuffer";
            B.send(null);
            return new Uint8Array(B.response);
          }, "readBinary");
        }
        readAsync = p0(async A => {
          if (isFileURI(A)) {
            return new Promise((Q, Z) => {
              var G = new XMLHttpRequest();
              G.open("GET", A, true);
              G.responseType = "arraybuffer";
              G.onload = () => {
                if (G.status == 200 || G.status == 0 && G.response) {
                  Q(G.response);
                  return;
                }
                Z(G.status);
              };
              G.onerror = Z;
              G.send(null);
            });
          }
          var B = await fetch(A, {
            credentials: "same-origin"
          });
          if (B.ok) {
            return B.arrayBuffer();
          }
          throw new Error(B.status + " : " + B.url);
        }, "readAsync");
      }
    }
    var out = Module.print || console.log.bind(console);
    var err = Module.printErr || console.error.bind(console);
    Object.assign(Module, moduleOverrides);
    moduleOverrides = null;
    if (Module.arguments) {
      arguments_ = Module.arguments;
    }
    if (Module.thisProgram) {
      thisProgram = Module.thisProgram;
    }
    var dynamicLibraries = Module.dynamicLibraries || [];
    var wasmBinary = Module.wasmBinary;
    var wasmMemory;
    var ABORT = false;
    var EXITSTATUS;
    function assert(A, B) {
      if (!A) {
        abort(B);
      }
    }
    p0(assert, "assert");
    var HEAP;
    var HEAP8;
    var HEAPU8;
    var HEAP16;
    var HEAPU16;
    var HEAP32;
    var HEAPU32;
    var HEAPF32;
    var HEAP64;
    var HEAPU64;
    var HEAPF64;
    var HEAP_DATA_VIEW;
    var runtimeInitialized = false;
    var isFileURI = p0(A => A.startsWith("file://"), "isFileURI");
    function updateMemoryViews() {
      var A = wasmMemory.buffer;
      Module.HEAP_DATA_VIEW = HEAP_DATA_VIEW = new DataView(A);
      Module.HEAP8 = HEAP8 = new Int8Array(A);
      Module.HEAP16 = HEAP16 = new Int16Array(A);
      Module.HEAPU8 = HEAPU8 = new Uint8Array(A);
      Module.HEAPU16 = HEAPU16 = new Uint16Array(A);
      Module.HEAP32 = HEAP32 = new Int32Array(A);
      Module.HEAPU32 = HEAPU32 = new Uint32Array(A);
      Module.HEAPF32 = HEAPF32 = new Float32Array(A);
      Module.HEAPF64 = HEAPF64 = new Float64Array(A);
      Module.HEAP64 = HEAP64 = new BigInt64Array(A);
      Module.HEAPU64 = HEAPU64 = new BigUint64Array(A);
    }
    p0(updateMemoryViews, "updateMemoryViews");
    if (Module.wasmMemory) {
      wasmMemory = Module.wasmMemory;
    } else {
      var INITIAL_MEMORY = Module.INITIAL_MEMORY || 33554432;
      wasmMemory = new WebAssembly.Memory({
        initial: INITIAL_MEMORY / 65536,
        maximum: 32768
      });
    }
    updateMemoryViews();
    var __RELOC_FUNCS__ = [];
    function preRun() {
      if (Module.preRun) {
        if (typeof Module.preRun == "function") {
          Module.preRun = [Module.preRun];
        }
        while (Module.preRun.length) {
          addOnPreRun(Module.preRun.shift());
        }
      }
      callRuntimeCallbacks(onPreRuns);
    }
    p0(preRun, "preRun");
    function initRuntime() {
      runtimeInitialized = true;
      callRuntimeCallbacks(__RELOC_FUNCS__);
      wasmExports.__wasm_call_ctors();
      callRuntimeCallbacks(onPostCtors);
    }
    p0(initRuntime, "initRuntime");
    function preMain() {}
    p0(preMain, "preMain");
    function postRun() {
      if (Module.postRun) {
        if (typeof Module.postRun == "function") {
          Module.postRun = [Module.postRun];
        }
        while (Module.postRun.length) {
          addOnPostRun(Module.postRun.shift());
        }
      }
      callRuntimeCallbacks(onPostRuns);
    }
    p0(postRun, "postRun");
    var runDependencies = 0;
    var dependenciesFulfilled = null;
    function getUniqueRunDependency(A) {
      return A;
    }
    p0(getUniqueRunDependency, "getUniqueRunDependency");
    function addRunDependency(A) {
      runDependencies++;
      Module.monitorRunDependencies?.(runDependencies);
    }
    p0(addRunDependency, "addRunDependency");
    function removeRunDependency(A) {
      runDependencies--;
      Module.monitorRunDependencies?.(runDependencies);
      if (runDependencies == 0) {
        if (dependenciesFulfilled) {
          var B = dependenciesFulfilled;
          dependenciesFulfilled = null;
          B();
        }
      }
    }
    p0(removeRunDependency, "removeRunDependency");
    function abort(A) {
      Module.onAbort?.(A);
      A = "Aborted(" + A + ")";
      err(A);
      ABORT = true;
      A += ". Build with -sASSERTIONS for more info.";
      var B = new WebAssembly.RuntimeError(A);
      readyPromiseReject(B);
      throw B;
    }
    p0(abort, "abort");
    var wasmBinaryFile;
    function findWasmBinary() {
      if (Module.locateFile) {
        return locateFile("tree-sitter.wasm");
      }
      return new URL("tree-sitter.wasm", import.meta.url).href;
    }
    p0(findWasmBinary, "findWasmBinary");
    function getBinarySync(A) {
      if (A == wasmBinaryFile && wasmBinary) {
        return new Uint8Array(wasmBinary);
      }
      if (readBinary) {
        return readBinary(A);
      }
      throw "both async and sync fetching of the wasm failed";
    }
    p0(getBinarySync, "getBinarySync");
    async function getWasmBinary(A) {
      if (!wasmBinary) {
        try {
          var B = await readAsync(A);
          return new Uint8Array(B);
        } catch {}
      }
      return getBinarySync(A);
    }
    p0(getWasmBinary, "getWasmBinary");
    async function instantiateArrayBuffer(A, B) {
      try {
        var Q = await getWasmBinary(A);
        var Z = await WebAssembly.instantiate(Q, B);
        return Z;
      } catch (G) {
        err(`failed to asynchronously prepare wasm: ${G}`);
        abort(G);
      }
    }
    p0(instantiateArrayBuffer, "instantiateArrayBuffer");
    async function instantiateAsync(A, B, Q) {
      if (!A && typeof WebAssembly.instantiateStreaming == "function" && !isFileURI(B) && !ENVIRONMENT_IS_NODE) {
        try {
          var Z = fetch(B, {
            credentials: "same-origin"
          });
          var G = await WebAssembly.instantiateStreaming(Z, Q);
          return G;
        } catch (Y) {
          err(`wasm streaming compile failed: ${Y}`);
          err("falling back to ArrayBuffer instantiation");
        }
      }
      return instantiateArrayBuffer(B, Q);
    }
    p0(instantiateAsync, "instantiateAsync");
    function getWasmImports() {
      return {
        env: wasmImports,
        wasi_snapshot_preview1: wasmImports,
        "GOT.mem": new Proxy(wasmImports, GOTHandler),
        "GOT.func": new Proxy(wasmImports, GOTHandler)
      };
    }
    p0(getWasmImports, "getWasmImports");
    async function createWasm() {
      function A(Y, I) {
        wasmExports = Y.exports;
        wasmExports = relocateExports(wasmExports, 1024);
        var W = getDylinkMetadata(I);
        if (W.neededDynlibs) {
          dynamicLibraries = W.neededDynlibs.concat(dynamicLibraries);
        }
        mergeLibSymbols(wasmExports, "main");
        LDSO.init();
        loadDylibs();
        __RELOC_FUNCS__.push(wasmExports.__wasm_apply_data_relocs);
        removeRunDependency("wasm-instantiate");
        return wasmExports;
      }
      p0(A, "receiveInstance");
      addRunDependency("wasm-instantiate");
      function B(Y) {
        return A(Y.instance, Y.module);
      }
      p0(B, "receiveInstantiationResult");
      var Q = getWasmImports();
      if (Module.instantiateWasm) {
        return new Promise((Y, I) => {
          Module.instantiateWasm(Q, (W, J) => {
            A(W, J);
            Y(W.exports);
          });
        });
      }
      wasmBinaryFile ??= findWasmBinary();
      try {
        var Z = await instantiateAsync(wasmBinary, wasmBinaryFile, Q);
        var G = B(Z);
        return G;
      } catch (Y) {
        readyPromiseReject(Y);
        return Promise.reject(Y);
      }
    }
    p0(createWasm, "createWasm");
    var ASM_CONSTS = {};
    class ExitStatus {
      static {
        p0(this, "ExitStatus");
      }
      name = "ExitStatus";
      constructor(A) {
        this.message = `Program terminated with exit(${A})`;
        this.status = A;
      }
    }
    var GOT = {};
    var currentModuleWeakSymbols = new Set([]);
    var GOTHandler = {
      get(A, B) {
        var Q = GOT[B];
        if (!Q) {
          Q = GOT[B] = new WebAssembly.Global({
            value: "i32",
            mutable: true
          });
        }
        if (!currentModuleWeakSymbols.has(B)) {
          Q.required = true;
        }
        return Q;
      }
    };
    var LE_HEAP_LOAD_F32 = p0(A => HEAP_DATA_VIEW.getFloat32(A, true), "LE_HEAP_LOAD_F32");
    var LE_HEAP_LOAD_F64 = p0(A => HEAP_DATA_VIEW.getFloat64(A, true), "LE_HEAP_LOAD_F64");
    var LE_HEAP_LOAD_I16 = p0(A => HEAP_DATA_VIEW.getInt16(A, true), "LE_HEAP_LOAD_I16");
    var LE_HEAP_LOAD_I32 = p0(A => HEAP_DATA_VIEW.getInt32(A, true), "LE_HEAP_LOAD_I32");
    var LE_HEAP_LOAD_U16 = p0(A => HEAP_DATA_VIEW.getUint16(A, true), "LE_HEAP_LOAD_U16");
    var LE_HEAP_LOAD_U32 = p0(A => HEAP_DATA_VIEW.getUint32(A, true), "LE_HEAP_LOAD_U32");
    var LE_HEAP_STORE_F32 = p0((A, B) => HEAP_DATA_VIEW.setFloat32(A, B, true), "LE_HEAP_STORE_F32");
    var LE_HEAP_STORE_F64 = p0((A, B) => HEAP_DATA_VIEW.setFloat64(A, B, true), "LE_HEAP_STORE_F64");
    var LE_HEAP_STORE_I16 = p0((A, B) => HEAP_DATA_VIEW.setInt16(A, B, true), "LE_HEAP_STORE_I16");
    var LE_HEAP_STORE_I32 = p0((A, B) => HEAP_DATA_VIEW.setInt32(A, B, true), "LE_HEAP_STORE_I32");
    var LE_HEAP_STORE_U16 = p0((A, B) => HEAP_DATA_VIEW.setUint16(A, B, true), "LE_HEAP_STORE_U16");
    var LE_HEAP_STORE_U32 = p0((A, B) => HEAP_DATA_VIEW.setUint32(A, B, true), "LE_HEAP_STORE_U32");
    var callRuntimeCallbacks = p0(A => {
      while (A.length > 0) {
        A.shift()(Module);
      }
    }, "callRuntimeCallbacks");
    var onPostRuns = [];
    var addOnPostRun = p0(A => onPostRuns.unshift(A), "addOnPostRun");
    var onPreRuns = [];
    var addOnPreRun = p0(A => onPreRuns.unshift(A), "addOnPreRun");
    var UTF8Decoder = typeof TextDecoder != "undefined" ? new TextDecoder() : undefined;
    var UTF8ArrayToString = p0((A, B = 0, Q = NaN) => {
      var Z = B + Q;
      var G = B;
      while (A[G] && !(G >= Z)) {
        ++G;
      }
      if (G - B > 16 && A.buffer && UTF8Decoder) {
        return UTF8Decoder.decode(A.subarray(B, G));
      }
      var Y = "";
      while (B < G) {
        var I = A[B++];
        if (!(I & 128)) {
          Y += String.fromCharCode(I);
          continue;
        }
        var W = A[B++] & 63;
        if ((I & 224) == 192) {
          Y += String.fromCharCode((I & 31) << 6 | W);
          continue;
        }
        var J = A[B++] & 63;
        if ((I & 240) == 224) {
          I = (I & 15) << 12 | W << 6 | J;
        } else {
          I = (I & 7) << 18 | W << 12 | J << 6 | A[B++] & 63;
        }
        if (I < 65536) {
          Y += String.fromCharCode(I);
        } else {
          var X = I - 65536;
          Y += String.fromCharCode(X >> 10 | 55296, X & 1023 | 56320);
        }
      }
      return Y;
    }, "UTF8ArrayToString");
    var getDylinkMetadata = p0(A => {
      var B = 0;
      var Q = 0;
      function Z() {
        return A[B++];
      }
      p0(Z, "getU8");
      function G() {
        var m = 0;
        var S = 1;
        while (true) {
          var a = A[B++];
          m += (a & 127) * S;
          S *= 128;
          if (!(a & 128)) {
            break;
          }
        }
        return m;
      }
      p0(G, "getLEB");
      function Y() {
        var m = G();
        B += m;
        return UTF8ArrayToString(A, B - m, m);
      }
      p0(Y, "getString");
      function I(m, S) {
        if (m) {
          throw new Error(S);
        }
      }
      p0(I, "failIf");
      var W = "dylink.0";
      if (A instanceof WebAssembly.Module) {
        var J = WebAssembly.Module.customSections(A, W);
        if (J.length === 0) {
          W = "dylink";
          J = WebAssembly.Module.customSections(A, W);
        }
        I(J.length === 0, "need dylink section");
        A = new Uint8Array(J[0]);
        Q = A.length;
      } else {
        var X = new Uint32Array(new Uint8Array(A.subarray(0, 24)).buffer);
        var F = X[0] == 1836278016 || X[0] == 6386541;
        I(!F, "need to see wasm magic number");
        I(A[8] !== 0, "need the dylink section to be first");
        B = 9;
        var V = G();
        Q = B + V;
        W = Y();
      }
      var K = {
        neededDynlibs: [],
        tlsExports: new Set(),
        weakImports: new Set()
      };
      if (W == "dylink") {
        K.memorySize = G();
        K.memoryAlign = G();
        K.tableSize = G();
        K.tableAlign = G();
        var H = G();
        for (var z = 0; z < H; ++z) {
          var D = Y();
          K.neededDynlibs.push(D);
        }
      } else {
        I(W !== "dylink.0");
        var C = 1;
        var w = 2;
        var L = 3;
        var N = 4;
        var T = 256;
        var M = 3;
        var P = 1;
        while (B < Q) {
          var _ = Z();
          var b = G();
          if (_ === C) {
            K.memorySize = G();
            K.memoryAlign = G();
            K.tableSize = G();
            K.tableAlign = G();
          } else if (_ === w) {
            var H = G();
            for (var z = 0; z < H; ++z) {
              D = Y();
              K.neededDynlibs.push(D);
            }
          } else if (_ === L) {
            var j = G();
            while (j--) {
              var l = Y();
              var u = G();
              if (u & T) {
                K.tlsExports.add(l);
              }
            }
          } else if (_ === N) {
            var j = G();
            while (j--) {
              var o = Y();
              var l = Y();
              var u = G();
              if ((u & M) == P) {
                K.weakImports.add(l);
              }
            }
          } else {
            B += b;
          }
        }
      }
      return K;
    }, "getDylinkMetadata");
    function getValue(A, B = "i8") {
      if (B.endsWith("*")) {
        B = "*";
      }
      switch (B) {
        case "i1":
          return HEAP8[A];
        case "i8":
          return HEAP8[A];
        case "i16":
          return LE_HEAP_LOAD_I16((A >> 1) * 2);
        case "i32":
          return LE_HEAP_LOAD_I32((A >> 2) * 4);
        case "i64":
          return HEAP64[A >> 3];
        case "float":
          return LE_HEAP_LOAD_F32((A >> 2) * 4);
        case "double":
          return LE_HEAP_LOAD_F64((A >> 3) * 8);
        case "*":
          return LE_HEAP_LOAD_U32((A >> 2) * 4);
        default:
          abort(`invalid type for getValue: ${B}`);
      }
    }
    p0(getValue, "getValue");
    var newDSO = p0((A, B, Q) => {
      var Z = {
        refcount: Infinity,
        name: A,
        exports: Q,
        global: true
      };
      LDSO.loadedLibsByName[A] = Z;
      if (B != null) {
        LDSO.loadedLibsByHandle[B] = Z;
      }
      return Z;
    }, "newDSO");
    var LDSO = {
      loadedLibsByName: {},
      loadedLibsByHandle: {},
      init() {
        newDSO("__main__", 0, wasmImports);
      }
    };
    var ___heap_base = 78224;
    var alignMemory = p0((A, B) => Math.ceil(A / B) * B, "alignMemory");
    var getMemory = p0(A => {
      if (runtimeInitialized) {
        return _calloc(A, 1);
      }
      var B = ___heap_base;
      var Q = B + alignMemory(A, 16);
      ___heap_base = Q;
      GOT.__heap_base.value = Q;
      return B;
    }, "getMemory");
    var isInternalSym = p0(A => ["__cpp_exception", "__c_longjmp", "__wasm_apply_data_relocs", "__dso_handle", "__tls_size", "__tls_align", "__set_stack_limits", "_emscripten_tls_init", "__wasm_init_tls", "__wasm_call_ctors", "__start_em_asm", "__stop_em_asm", "__start_em_js", "__stop_em_js"].includes(A) || A.startsWith("__em_js__"), "isInternalSym");
    var uleb128Encode = p0((A, B) => {
      if (A < 128) {
        B.push(A);
      } else {
        B.push(A % 128 | 128, A >> 7);
      }
    }, "uleb128Encode");
    var sigToWasmTypes = p0(A => {
      var B = {
        i: "i32",
        j: "i64",
        f: "f32",
        d: "f64",
        e: "externref",
        p: "i32"
      };
      var Q = {
        parameters: [],
        results: A[0] == "v" ? [] : [B[A[0]]]
      };
      for (var Z = 1; Z < A.length; ++Z) {
        Q.parameters.push(B[A[Z]]);
      }
      return Q;
    }, "sigToWasmTypes");
    var generateFuncType = p0((A, B) => {
      var Q = A.slice(0, 1);
      var Z = A.slice(1);
      var G = {
        i: 127,
        p: 127,
        j: 126,
        f: 125,
        d: 124,
        e: 111
      };
      B.push(96);
      uleb128Encode(Z.length, B);
      for (var Y = 0; Y < Z.length; ++Y) {
        B.push(G[Z[Y]]);
      }
      if (Q == "v") {
        B.push(0);
      } else {
        B.push(1, G[Q]);
      }
    }, "generateFuncType");
    var convertJsFunctionToWasm = p0((A, B) => {
      if (typeof WebAssembly.Function == "function") {
        return new WebAssembly.Function(sigToWasmTypes(B), A);
      }
      var Q = [1];
      generateFuncType(B, Q);
      var Z = [0, 97, 115, 109, 1, 0, 0, 0, 1];
      uleb128Encode(Q.length, Z);
      Z.push(...Q);
      Z.push(2, 7, 1, 1, 101, 1, 102, 0, 0, 7, 5, 1, 1, 102, 0, 0);
      var G = new WebAssembly.Module(new Uint8Array(Z));
      var Y = new WebAssembly.Instance(G, {
        e: {
          f: A
        }
      });
      var I = Y.exports.f;
      return I;
    }, "convertJsFunctionToWasm");
    var wasmTableMirror = [];
    var wasmTable = new WebAssembly.Table({
      initial: 31,
      element: "anyfunc"
    });
    var getWasmTableEntry = p0(A => {
      var B = wasmTableMirror[A];
      if (!B) {
        if (A >= wasmTableMirror.length) {
          wasmTableMirror.length = A + 1;
        }
        wasmTableMirror[A] = B = wasmTable.get(A);
      }
      return B;
    }, "getWasmTableEntry");
    var updateTableMap = p0((A, B) => {
      if (functionsInTableMap) {
        for (var Q = A; Q < A + B; Q++) {
          var Z = getWasmTableEntry(Q);
          if (Z) {
            functionsInTableMap.set(Z, Q);
          }
        }
      }
    }, "updateTableMap");
    var functionsInTableMap;
    var getFunctionAddress = p0(A => {
      if (!functionsInTableMap) {
        functionsInTableMap = new WeakMap();
        updateTableMap(0, wasmTable.length);
      }
      return functionsInTableMap.get(A) || 0;
    }, "getFunctionAddress");
    var freeTableIndexes = [];
    var getEmptyTableSlot = p0(() => {
      if (freeTableIndexes.length) {
        return freeTableIndexes.pop();
      }
      try {
        wasmTable.grow(1);
      } catch (A) {
        if (!(A instanceof RangeError)) {
          throw A;
        }
        throw "Unable to grow wasm table. Set ALLOW_TABLE_GROWTH.";
      }
      return wasmTable.length - 1;
    }, "getEmptyTableSlot");
    var setWasmTableEntry = p0((A, B) => {
      wasmTable.set(A, B);
      wasmTableMirror[A] = wasmTable.get(A);
    }, "setWasmTableEntry");
    var addFunction = p0((A, B) => {
      var Q = getFunctionAddress(A);
      if (Q) {
        return Q;
      }
      var Z = getEmptyTableSlot();
      try {
        setWasmTableEntry(Z, A);
      } catch (Y) {
        if (!(Y instanceof TypeError)) {
          throw Y;
        }
        var G = convertJsFunctionToWasm(A, B);
        setWasmTableEntry(Z, G);
      }
      functionsInTableMap.set(A, Z);
      return Z;
    }, "addFunction");
    var updateGOT = p0((A, B) => {
      for (var Q in A) {
        if (isInternalSym(Q)) {
          continue;
        }
        var Z = A[Q];
        GOT[Q] ||= new WebAssembly.Global({
          value: "i32",
          mutable: true
        });
        if (B || GOT[Q].value == 0) {
          if (typeof Z == "function") {
            GOT[Q].value = addFunction(Z);
          } else if (typeof Z == "number") {
            GOT[Q].value = Z;
          } else {
            err(`unhandled export type for '${Q}': ${typeof Z}`);
          }
        }
      }
    }, "updateGOT");
    var relocateExports = p0((A, B, Q) => {
      var Z = {};
      for (var G in A) {
        var Y = A[G];
        if (typeof Y == "object") {
          Y = Y.value;
        }
        if (typeof Y == "number") {
          Y += B;
        }
        Z[G] = Y;
      }
      updateGOT(Z, Q);
      return Z;
    }, "relocateExports");
    var isSymbolDefined = p0(A => {
      var B = wasmImports[A];
      if (!B || B.stub) {
        return false;
      }
      return true;
    }, "isSymbolDefined");
    var dynCall = p0((A, B, Q = []) => {
      var Z = getWasmTableEntry(B)(...Q);
      return Z;
    }, "dynCall");
    var stackSave = p0(() => _emscripten_stack_get_current(), "stackSave");
    var stackRestore = p0(A => __emscripten_stack_restore(A), "stackRestore");
    var createInvokeFunction = p0(A => (B, ...Q) => {
      var Z = stackSave();
      try {
        return dynCall(A, B, Q);
      } catch (G) {
        stackRestore(Z);
        if (G !== G + 0) {
          throw G;
        }
        _setThrew(1, 0);
        if (A[0] == "j") {
          return 0n;
        }
      }
    }, "createInvokeFunction");
    var resolveGlobalSymbol = p0((A, B = false) => {
      var Q;
      if (isSymbolDefined(A)) {
        Q = wasmImports[A];
      } else if (A.startsWith("invoke_")) {
        Q = wasmImports[A] = createInvokeFunction(A.split("_")[1]);
      }
      return {
        sym: Q,
        name: A
      };
    }, "resolveGlobalSymbol");
    var onPostCtors = [];
    var addOnPostCtor = p0(A => onPostCtors.unshift(A), "addOnPostCtor");
    var UTF8ToString = p0((A, B) => A ? UTF8ArrayToString(HEAPU8, A, B) : "", "UTF8ToString");
    var loadWebAssemblyModule = p0((binary, flags, libName, localScope, handle) => {
      var metadata = getDylinkMetadata(binary);
      currentModuleWeakSymbols = metadata.weakImports;
      function loadModule() {
        var memAlign = Math.pow(2, metadata.memoryAlign);
        var memoryBase = metadata.memorySize ? alignMemory(getMemory(metadata.memorySize + memAlign), memAlign) : 0;
        var tableBase = metadata.tableSize ? wasmTable.length : 0;
        if (handle) {
          HEAP8[handle + 8] = 1;
          LE_HEAP_STORE_U32((handle + 12 >> 2) * 4, memoryBase);
          LE_HEAP_STORE_I32((handle + 16 >> 2) * 4, metadata.memorySize);
          LE_HEAP_STORE_U32((handle + 20 >> 2) * 4, tableBase);
          LE_HEAP_STORE_I32((handle + 24 >> 2) * 4, metadata.tableSize);
        }
        if (metadata.tableSize) {
          wasmTable.grow(metadata.tableSize);
        }
        var moduleExports;
        function resolveSymbol(A) {
          var B = resolveGlobalSymbol(A).sym;
          if (!B && localScope) {
            B = localScope[A];
          }
          if (!B) {
            B = moduleExports[A];
          }
          return B;
        }
        p0(resolveSymbol, "resolveSymbol");
        var proxyHandler = {
          get(A, B) {
            switch (B) {
              case "__memory_base":
                return memoryBase;
              case "__table_base":
                return tableBase;
            }
            if (B in wasmImports && !wasmImports[B].stub) {
              var Q = wasmImports[B];
              return Q;
            }
            if (!(B in A)) {
              var Z;
              A[B] = (...G) => {
                Z ||= resolveSymbol(B);
                return Z(...G);
              };
            }
            return A[B];
          }
        };
        var proxy = new Proxy({}, proxyHandler);
        var info = {
          "GOT.mem": new Proxy({}, GOTHandler),
          "GOT.func": new Proxy({}, GOTHandler),
          env: proxy,
          wasi_snapshot_preview1: proxy
        };
        function postInstantiation(module, instance) {
          updateTableMap(tableBase, metadata.tableSize);
          moduleExports = relocateExports(instance.exports, memoryBase);
          if (!flags.allowUndefined) {
            reportUndefinedSymbols();
          }
          function addEmAsm(addr, body) {
            var args = [];
            var arity = 0;
            for (; arity < 16; arity++) {
              if (body.indexOf("$" + arity) != -1) {
                args.push("$" + arity);
              } else {
                break;
              }
            }
            args = args.join(",");
            var func = `(${args}) => { ${body} };`;
            ASM_CONSTS[start] = eval(func);
          }
          p0(addEmAsm, "addEmAsm");
          if ("__start_em_asm" in moduleExports) {
            var {
              __start_em_asm: start,
              __stop_em_asm: stop
            } = moduleExports;
            while (start < stop) {
              var jsString = UTF8ToString(start);
              addEmAsm(start, jsString);
              start = HEAPU8.indexOf(0, start) + 1;
            }
          }
          function addEmJs(name, cSig, body) {
            var jsArgs = [];
            cSig = cSig.slice(1, -1);
            if (cSig != "void") {
              cSig = cSig.split(",");
              for (var i in cSig) {
                var jsArg = cSig[i].split(" ").pop();
                jsArgs.push(jsArg.replace("*", ""));
              }
            }
            var func = `(${jsArgs}) => ${body};`;
            moduleExports[name] = eval(func);
          }
          p0(addEmJs, "addEmJs");
          for (var name in moduleExports) {
            if (name.startsWith("__em_js__")) {
              var start = moduleExports[name];
              var jsString = UTF8ToString(start);
              var parts = jsString.split("<::>");
              addEmJs(name.replace("__em_js__", ""), parts[0], parts[1]);
              delete moduleExports[name];
            }
          }
          var applyRelocs = moduleExports.__wasm_apply_data_relocs;
          if (applyRelocs) {
            if (runtimeInitialized) {
              applyRelocs();
            } else {
              __RELOC_FUNCS__.push(applyRelocs);
            }
          }
          var init = moduleExports.__wasm_call_ctors;
          if (init) {
            if (runtimeInitialized) {
              init();
            } else {
              addOnPostCtor(init);
            }
          }
          return moduleExports;
        }
        p0(postInstantiation, "postInstantiation");
        if (flags.loadAsync) {
          if (binary instanceof WebAssembly.Module) {
            var instance = new WebAssembly.Instance(binary, info);
            return Promise.resolve(postInstantiation(binary, instance));
          }
          return WebAssembly.instantiate(binary, info).then(A => postInstantiation(A.module, A.instance));
        }
        var module = binary instanceof WebAssembly.Module ? binary : new WebAssembly.Module(binary);
        var instance = new WebAssembly.Instance(module, info);
        return postInstantiation(module, instance);
      }
      p0(loadModule, "loadModule");
      if (flags.loadAsync) {
        return metadata.neededDynlibs.reduce((A, B) => A.then(() => loadDynamicLibrary(B, flags, localScope)), Promise.resolve()).then(loadModule);
      }
      metadata.neededDynlibs.forEach(A => loadDynamicLibrary(A, flags, localScope));
      return loadModule();
    }, "loadWebAssemblyModule");
    var mergeLibSymbols = p0((A, B) => {
      for (var [Q, Z] of Object.entries(A)) {
        let G = p0(I => {
          if (!isSymbolDefined(I)) {
            wasmImports[I] = Z;
          }
        }, "setImport");
        G(Q);
        let Y = "__main_argc_argv";
        if (Q == "main") {
          G(Y);
        }
        if (Q == Y) {
          G("main");
        }
      }
    }, "mergeLibSymbols");
    var asyncLoad = p0(async A => {
      var B = await readAsync(A);
      return new Uint8Array(B);
    }, "asyncLoad");
    function loadDynamicLibrary(A, B = {
      global: true,
      nodelete: true
    }, Q, Z) {
      var G = LDSO.loadedLibsByName[A];
      if (G) {
        if (!B.global) {
          if (Q) {
            Object.assign(Q, G.exports);
          }
        } else if (!G.global) {
          G.global = true;
          mergeLibSymbols(G.exports, A);
        }
        if (B.nodelete && G.refcount !== Infinity) {
          G.refcount = Infinity;
        }
        G.refcount++;
        if (Z) {
          LDSO.loadedLibsByHandle[Z] = G;
        }
        if (B.loadAsync) {
          return Promise.resolve(true);
        } else {
          return true;
        }
      }
      G = newDSO(A, Z, "loading");
      G.refcount = B.nodelete ? Infinity : 1;
      G.global = B.global;
      function Y() {
        if (Z) {
          var J = LE_HEAP_LOAD_U32((Z + 28 >> 2) * 4);
          var X = LE_HEAP_LOAD_U32((Z + 32 >> 2) * 4);
          if (J && X) {
            var F = HEAP8.slice(J, J + X);
            if (B.loadAsync) {
              return Promise.resolve(F);
            } else {
              return F;
            }
          }
        }
        var V = locateFile(A);
        if (B.loadAsync) {
          return asyncLoad(V);
        }
        if (!readBinary) {
          throw new Error(`${V}: file not found, and synchronous loading of external files is not available`);
        }
        return readBinary(V);
      }
      p0(Y, "loadLibData");
      function I() {
        if (B.loadAsync) {
          return Y().then(J => loadWebAssemblyModule(J, B, A, Q, Z));
        }
        return loadWebAssemblyModule(Y(), B, A, Q, Z);
      }
      p0(I, "getExports");
      function W(J) {
        if (G.global) {
          mergeLibSymbols(J, A);
        } else if (Q) {
          Object.assign(Q, J);
        }
        G.exports = J;
      }
      p0(W, "moduleLoaded");
      if (B.loadAsync) {
        return I().then(J => {
          W(J);
          return true;
        });
      }
      W(I());
      return true;
    }
    p0(loadDynamicLibrary, "loadDynamicLibrary");
    var reportUndefinedSymbols = p0(() => {
      for (var [A, B] of Object.entries(GOT)) {
        if (B.value == 0) {
          var Q = resolveGlobalSymbol(A, true).sym;
          if (!Q && !B.required) {
            continue;
          }
          if (typeof Q == "function") {
            B.value = addFunction(Q, Q.sig);
          } else if (typeof Q == "number") {
            B.value = Q;
          } else {
            throw new Error(`bad export type for '${A}': ${typeof Q}`);
          }
        }
      }
    }, "reportUndefinedSymbols");
    var loadDylibs = p0(() => {
      if (!dynamicLibraries.length) {
        reportUndefinedSymbols();
        return;
      }
      addRunDependency("loadDylibs");
      dynamicLibraries.reduce((A, B) => A.then(() => loadDynamicLibrary(B, {
        loadAsync: true,
        global: true,
        nodelete: true,
        allowUndefined: true
      })), Promise.resolve()).then(() => {
        reportUndefinedSymbols();
        removeRunDependency("loadDylibs");
      });
    }, "loadDylibs");
    var noExitRuntime = Module.noExitRuntime || true;
    function setValue(A, B, Q = "i8") {
      if (Q.endsWith("*")) {
        Q = "*";
      }
      switch (Q) {
        case "i1":
          HEAP8[A] = B;
          break;
        case "i8":
          HEAP8[A] = B;
          break;
        case "i16":
          LE_HEAP_STORE_I16((A >> 1) * 2, B);
          break;
        case "i32":
          LE_HEAP_STORE_I32((A >> 2) * 4, B);
          break;
        case "i64":
          HEAP64[A >> 3] = BigInt(B);
          break;
        case "float":
          LE_HEAP_STORE_F32((A >> 2) * 4, B);
          break;
        case "double":
          LE_HEAP_STORE_F64((A >> 3) * 8, B);
          break;
        case "*":
          LE_HEAP_STORE_U32((A >> 2) * 4, B);
          break;
        default:
          abort(`invalid type for setValue: ${Q}`);
      }
    }
    p0(setValue, "setValue");
    var ___memory_base = new WebAssembly.Global({
      value: "i32",
      mutable: false
    }, 1024);
    var ___stack_pointer = new WebAssembly.Global({
      value: "i32",
      mutable: true
    }, 78224);
    var ___table_base = new WebAssembly.Global({
      value: "i32",
      mutable: false
    }, 1);
    var __abort_js = p0(() => abort(""), "__abort_js");
    __abort_js.sig = "v";
    var _emscripten_get_now = p0(() => performance.now(), "_emscripten_get_now");
    _emscripten_get_now.sig = "d";
    var _emscripten_date_now = p0(() => Date.now(), "_emscripten_date_now");
    _emscripten_date_now.sig = "d";
    var nowIsMonotonic = 1;
    var checkWasiClock = p0(A => A >= 0 && A <= 3, "checkWasiClock");
    var INT53_MAX = 9007199254740992;
    var INT53_MIN = -9007199254740992;
    var bigintToI53Checked = p0(A => A < INT53_MIN || A > INT53_MAX ? NaN : Number(A), "bigintToI53Checked");
    function _clock_time_get(A, B, Q) {
      B = bigintToI53Checked(B);
      if (!checkWasiClock(A)) {
        return 28;
      }
      var Z;
      if (A === 0) {
        Z = _emscripten_date_now();
      } else if (nowIsMonotonic) {
        Z = _emscripten_get_now();
      } else {
        return 52;
      }
      var G = Math.round(Z * 1000 * 1000);
      HEAP64[Q >> 3] = BigInt(G);
      return 0;
    }
    p0(_clock_time_get, "_clock_time_get");
    _clock_time_get.sig = "iijp";
    var getHeapMax = p0(() => 2147483648, "getHeapMax");
    var growMemory = p0(A => {
      var B = wasmMemory.buffer;
      var Q = (A - B.byteLength + 65535) / 65536 | 0;
      try {
        wasmMemory.grow(Q);
        updateMemoryViews();
        return 1;
      } catch (Z) {}
    }, "growMemory");
    var _emscripten_resize_heap = p0(A => {
      var B = HEAPU8.length;
      A >>>= 0;
      var Q = getHeapMax();
      if (A > Q) {
        return false;
      }
      for (var Z = 1; Z <= 4; Z *= 2) {
        var G = B * (1 + 0.2 / Z);
        G = Math.min(G, A + 100663296);
        var Y = Math.min(Q, alignMemory(Math.max(A, G), 65536));
        var I = growMemory(Y);
        if (I) {
          return true;
        }
      }
      return false;
    }, "_emscripten_resize_heap");
    _emscripten_resize_heap.sig = "ip";
    var _fd_close = p0(A => 52, "_fd_close");
    _fd_close.sig = "ii";
    function _fd_seek(A, B, Q, Z) {
      B = bigintToI53Checked(B);
      return 70;
    }
    p0(_fd_seek, "_fd_seek");
    _fd_seek.sig = "iijip";
    var printCharBuffers = [null, [], []];
    var printChar = p0((A, B) => {
      var Q = printCharBuffers[A];
      if (B === 0 || B === 10) {
        (A === 1 ? out : err)(UTF8ArrayToString(Q));
        Q.length = 0;
      } else {
        Q.push(B);
      }
    }, "printChar");
    var flush_NO_FILESYSTEM = p0(() => {
      if (printCharBuffers[1].length) {
        printChar(1, 10);
      }
      if (printCharBuffers[2].length) {
        printChar(2, 10);
      }
    }, "flush_NO_FILESYSTEM");
    var SYSCALLS = {
      varargs: undefined,
      getStr(A) {
        var B = UTF8ToString(A);
        return B;
      }
    };
    var _fd_write = p0((A, B, Q, Z) => {
      var G = 0;
      for (var Y = 0; Y < Q; Y++) {
        var I = LE_HEAP_LOAD_U32((B >> 2) * 4);
        var W = LE_HEAP_LOAD_U32((B + 4 >> 2) * 4);
        B += 8;
        for (var J = 0; J < W; J++) {
          printChar(A, HEAPU8[I + J]);
        }
        G += W;
      }
      LE_HEAP_STORE_U32((Z >> 2) * 4, G);
      return 0;
    }, "_fd_write");
    _fd_write.sig = "iippp";
    function _tree_sitter_log_callback(A, B) {
      if (Module.currentLogCallback) {
        let Q = UTF8ToString(B);
        Module.currentLogCallback(Q, A !== 0);
      }
    }
    p0(_tree_sitter_log_callback, "_tree_sitter_log_callback");
    function _tree_sitter_parse_callback(A, B, Q, Z, G) {
      let I = Module.currentParseCallback(B, {
        row: Q,
        column: Z
      });
      if (typeof I === "string") {
        setValue(G, I.length, "i32");
        stringToUTF16(I, A, 10240);
      } else {
        setValue(G, 0, "i32");
      }
    }
    p0(_tree_sitter_parse_callback, "_tree_sitter_parse_callback");
    function _tree_sitter_progress_callback(A, B) {
      if (Module.currentProgressCallback) {
        return Module.currentProgressCallback({
          currentOffset: A,
          hasError: B
        });
      }
      return false;
    }
    p0(_tree_sitter_progress_callback, "_tree_sitter_progress_callback");
    function _tree_sitter_query_progress_callback(A) {
      if (Module.currentQueryProgressCallback) {
        return Module.currentQueryProgressCallback({
          currentOffset: A
        });
      }
      return false;
    }
    p0(_tree_sitter_query_progress_callback, "_tree_sitter_query_progress_callback");
    var runtimeKeepaliveCounter = 0;
    var keepRuntimeAlive = p0(() => noExitRuntime || runtimeKeepaliveCounter > 0, "keepRuntimeAlive");
    var _proc_exit = p0(A => {
      EXITSTATUS = A;
      if (!keepRuntimeAlive()) {
        Module.onExit?.(A);
        ABORT = true;
      }
      quit_(A, new ExitStatus(A));
    }, "_proc_exit");
    _proc_exit.sig = "vi";
    var exitJS = p0((A, B) => {
      EXITSTATUS = A;
      _proc_exit(A);
    }, "exitJS");
    var handleException = p0(A => {
      if (A instanceof ExitStatus || A == "unwind") {
        return EXITSTATUS;
      }
      quit_(1, A);
    }, "handleException");
    var lengthBytesUTF8 = p0(A => {
      var B = 0;
      for (var Q = 0; Q < A.length; ++Q) {
        var Z = A.charCodeAt(Q);
        if (Z <= 127) {
          B++;
        } else if (Z <= 2047) {
          B += 2;
        } else if (Z >= 55296 && Z <= 57343) {
          B += 4;
          ++Q;
        } else {
          B += 3;
        }
      }
      return B;
    }, "lengthBytesUTF8");
    var stringToUTF8Array = p0((A, B, Q, Z) => {
      if (!(Z > 0)) {
        return 0;
      }
      var G = Q;
      var Y = Q + Z - 1;
      for (var I = 0; I < A.length; ++I) {
        var W = A.charCodeAt(I);
        if (W >= 55296 && W <= 57343) {
          var J = A.charCodeAt(++I);
          W = 65536 + ((W & 1023) << 10) | J & 1023;
        }
        if (W <= 127) {
          if (Q >= Y) {
            break;
          }
          B[Q++] = W;
        } else if (W <= 2047) {
          if (Q + 1 >= Y) {
            break;
          }
          B[Q++] = W >> 6 | 192;
          B[Q++] = W & 63 | 128;
        } else if (W <= 65535) {
          if (Q + 2 >= Y) {
            break;
          }
          B[Q++] = W >> 12 | 224;
          B[Q++] = W >> 6 & 63 | 128;
          B[Q++] = W & 63 | 128;
        } else {
          if (Q + 3 >= Y) {
            break;
          }
          B[Q++] = W >> 18 | 240;
          B[Q++] = W >> 12 & 63 | 128;
          B[Q++] = W >> 6 & 63 | 128;
          B[Q++] = W & 63 | 128;
        }
      }
      B[Q] = 0;
      return Q - G;
    }, "stringToUTF8Array");
    var stringToUTF8 = p0((A, B, Q) => stringToUTF8Array(A, HEAPU8, B, Q), "stringToUTF8");
    var stackAlloc = p0(A => __emscripten_stack_alloc(A), "stackAlloc");
    var stringToUTF8OnStack = p0(A => {
      var B = lengthBytesUTF8(A) + 1;
      var Q = stackAlloc(B);
      stringToUTF8(A, Q, B);
      return Q;
    }, "stringToUTF8OnStack");
    var AsciiToString = p0(A => {
      var B = "";
      while (true) {
        var Q = HEAPU8[A++];
        if (!Q) {
          return B;
        }
        B += String.fromCharCode(Q);
      }
    }, "AsciiToString");
    var stringToUTF16 = p0((A, B, Q) => {
      Q ??= 2147483647;
      if (Q < 2) {
        return 0;
      }
      Q -= 2;
      var Z = B;
      var G = Q < A.length * 2 ? Q / 2 : A.length;
      for (var Y = 0; Y < G; ++Y) {
        var I = A.charCodeAt(Y);
        LE_HEAP_STORE_I16((B >> 1) * 2, I);
        B += 2;
      }
      LE_HEAP_STORE_I16((B >> 1) * 2, 0);
      return B - Z;
    }, "stringToUTF16");
    var wasmImports = {
      __heap_base: ___heap_base,
      __indirect_function_table: wasmTable,
      __memory_base: ___memory_base,
      __stack_pointer: ___stack_pointer,
      __table_base: ___table_base,
      _abort_js: __abort_js,
      clock_time_get: _clock_time_get,
      emscripten_resize_heap: _emscripten_resize_heap,
      fd_close: _fd_close,
      fd_seek: _fd_seek,
      fd_write: _fd_write,
      memory: wasmMemory,
      tree_sitter_log_callback: _tree_sitter_log_callback,
      tree_sitter_parse_callback: _tree_sitter_parse_callback,
      tree_sitter_progress_callback: _tree_sitter_progress_callback,
      tree_sitter_query_progress_callback: _tree_sitter_query_progress_callback
    };
    var wasmExports = await createWasm();
    var ___wasm_call_ctors = wasmExports.__wasm_call_ctors;
    var _malloc = Module._malloc = wasmExports.malloc;
    var _calloc = Module._calloc = wasmExports.calloc;
    var _realloc = Module._realloc = wasmExports.realloc;
    var _free = Module._free = wasmExports.free;
    var _memcmp = Module._memcmp = wasmExports.memcmp;
    var _ts_language_symbol_count = Module._ts_language_symbol_count = wasmExports.ts_language_symbol_count;
    var _ts_language_state_count = Module._ts_language_state_count = wasmExports.ts_language_state_count;
    var _ts_language_version = Module._ts_language_version = wasmExports.ts_language_version;
    var _ts_language_abi_version = Module._ts_language_abi_version = wasmExports.ts_language_abi_version;
    var _ts_language_metadata = Module._ts_language_metadata = wasmExports.ts_language_metadata;
    var _ts_language_name = Module._ts_language_name = wasmExports.ts_language_name;
    var _ts_language_field_count = Module._ts_language_field_count = wasmExports.ts_language_field_count;
    var _ts_language_next_state = Module._ts_language_next_state = wasmExports.ts_language_next_state;
    var _ts_language_symbol_name = Module._ts_language_symbol_name = wasmExports.ts_language_symbol_name;
    var _ts_language_symbol_for_name = Module._ts_language_symbol_for_name = wasmExports.ts_language_symbol_for_name;
    var _strncmp = Module._strncmp = wasmExports.strncmp;
    var _ts_language_symbol_type = Module._ts_language_symbol_type = wasmExports.ts_language_symbol_type;
    var _ts_language_field_name_for_id = Module._ts_language_field_name_for_id = wasmExports.ts_language_field_name_for_id;
    var _ts_lookahead_iterator_new = Module._ts_lookahead_iterator_new = wasmExports.ts_lookahead_iterator_new;
    var _ts_lookahead_iterator_delete = Module._ts_lookahead_iterator_delete = wasmExports.ts_lookahead_iterator_delete;
    var _ts_lookahead_iterator_reset_state = Module._ts_lookahead_iterator_reset_state = wasmExports.ts_lookahead_iterator_reset_state;
    var _ts_lookahead_iterator_reset = Module._ts_lookahead_iterator_reset = wasmExports.ts_lookahead_iterator_reset;
    var _ts_lookahead_iterator_next = Module._ts_lookahead_iterator_next = wasmExports.ts_lookahead_iterator_next;
    var _ts_lookahead_iterator_current_symbol = Module._ts_lookahead_iterator_current_symbol = wasmExports.ts_lookahead_iterator_current_symbol;
    var _ts_parser_delete = Module._ts_parser_delete = wasmExports.ts_parser_delete;
    var _ts_parser_reset = Module._ts_parser_reset = wasmExports.ts_parser_reset;
    var _ts_parser_set_language = Module._ts_parser_set_language = wasmExports.ts_parser_set_language;
    var _ts_parser_timeout_micros = Module._ts_parser_timeout_micros = wasmExports.ts_parser_timeout_micros;
    var _ts_parser_set_timeout_micros = Module._ts_parser_set_timeout_micros = wasmExports.ts_parser_set_timeout_micros;
    var _ts_parser_set_included_ranges = Module._ts_parser_set_included_ranges = wasmExports.ts_parser_set_included_ranges;
    var _ts_query_new = Module._ts_query_new = wasmExports.ts_query_new;
    var _ts_query_delete = Module._ts_query_delete = wasmExports.ts_query_delete;
    var _iswspace = Module._iswspace = wasmExports.iswspace;
    var _iswalnum = Module._iswalnum = wasmExports.iswalnum;
    var _ts_query_pattern_count = Module._ts_query_pattern_count = wasmExports.ts_query_pattern_count;
    var _ts_query_capture_count = Module._ts_query_capture_count = wasmExports.ts_query_capture_count;
    var _ts_query_string_count = Module._ts_query_string_count = wasmExports.ts_query_string_count;
    var _ts_query_capture_name_for_id = Module._ts_query_capture_name_for_id = wasmExports.ts_query_capture_name_for_id;
    var _ts_query_capture_quantifier_for_id = Module._ts_query_capture_quantifier_for_id = wasmExports.ts_query_capture_quantifier_for_id;
    var _ts_query_string_value_for_id = Module._ts_query_string_value_for_id = wasmExports.ts_query_string_value_for_id;
    var _ts_query_predicates_for_pattern = Module._ts_query_predicates_for_pattern = wasmExports.ts_query_predicates_for_pattern;
    var _ts_query_start_byte_for_pattern = Module._ts_query_start_byte_for_pattern = wasmExports.ts_query_start_byte_for_pattern;
    var _ts_query_end_byte_for_pattern = Module._ts_query_end_byte_for_pattern = wasmExports.ts_query_end_byte_for_pattern;
    var _ts_query_is_pattern_rooted = Module._ts_query_is_pattern_rooted = wasmExports.ts_query_is_pattern_rooted;
    var _ts_query_is_pattern_non_local = Module._ts_query_is_pattern_non_local = wasmExports.ts_query_is_pattern_non_local;
    var _ts_query_is_pattern_guaranteed_at_step = Module._ts_query_is_pattern_guaranteed_at_step = wasmExports.ts_query_is_pattern_guaranteed_at_step;
    var _ts_query_disable_capture = Module._ts_query_disable_capture = wasmExports.ts_query_disable_capture;
    var _ts_query_disable_pattern = Module._ts_query_disable_pattern = wasmExports.ts_query_disable_pattern;
    var _ts_tree_copy = Module._ts_tree_copy = wasmExports.ts_tree_copy;
    var _ts_tree_delete = Module._ts_tree_delete = wasmExports.ts_tree_delete;
    var _ts_init = Module._ts_init = wasmExports.ts_init;
    var _ts_parser_new_wasm = Module._ts_parser_new_wasm = wasmExports.ts_parser_new_wasm;
    var _ts_parser_enable_logger_wasm = Module._ts_parser_enable_logger_wasm = wasmExports.ts_parser_enable_logger_wasm;
    var _ts_parser_parse_wasm = Module._ts_parser_parse_wasm = wasmExports.ts_parser_parse_wasm;
    var _ts_parser_included_ranges_wasm = Module._ts_parser_included_ranges_wasm = wasmExports.ts_parser_included_ranges_wasm;
    var _ts_language_type_is_named_wasm = Module._ts_language_type_is_named_wasm = wasmExports.ts_language_type_is_named_wasm;
    var _ts_language_type_is_visible_wasm = Module._ts_language_type_is_visible_wasm = wasmExports.ts_language_type_is_visible_wasm;
    var _ts_language_supertypes_wasm = Module._ts_language_supertypes_wasm = wasmExports.ts_language_supertypes_wasm;
    var _ts_language_subtypes_wasm = Module._ts_language_subtypes_wasm = wasmExports.ts_language_subtypes_wasm;
    var _ts_tree_root_node_wasm = Module._ts_tree_root_node_wasm = wasmExports.ts_tree_root_node_wasm;
    var _ts_tree_root_node_with_offset_wasm = Module._ts_tree_root_node_with_offset_wasm = wasmExports.ts_tree_root_node_with_offset_wasm;
    var _ts_tree_edit_wasm = Module._ts_tree_edit_wasm = wasmExports.ts_tree_edit_wasm;
    var _ts_tree_included_ranges_wasm = Module._ts_tree_included_ranges_wasm = wasmExports.ts_tree_included_ranges_wasm;
    var _ts_tree_get_changed_ranges_wasm = Module._ts_tree_get_changed_ranges_wasm = wasmExports.ts_tree_get_changed_ranges_wasm;
    var _ts_tree_cursor_new_wasm = Module._ts_tree_cursor_new_wasm = wasmExports.ts_tree_cursor_new_wasm;
    var _ts_tree_cursor_copy_wasm = Module._ts_tree_cursor_copy_wasm = wasmExports.ts_tree_cursor_copy_wasm;
    var _ts_tree_cursor_delete_wasm = Module._ts_tree_cursor_delete_wasm = wasmExports.ts_tree_cursor_delete_wasm;
    var _ts_tree_cursor_reset_wasm = Module._ts_tree_cursor_reset_wasm = wasmExports.ts_tree_cursor_reset_wasm;
    var _ts_tree_cursor_reset_to_wasm = Module._ts_tree_cursor_reset_to_wasm = wasmExports.ts_tree_cursor_reset_to_wasm;
    var _ts_tree_cursor_goto_first_child_wasm = Module._ts_tree_cursor_goto_first_child_wasm = wasmExports.ts_tree_cursor_goto_first_child_wasm;
    var _ts_tree_cursor_goto_last_child_wasm = Module._ts_tree_cursor_goto_last_child_wasm = wasmExports.ts_tree_cursor_goto_last_child_wasm;
    var _ts_tree_cursor_goto_first_child_for_index_wasm = Module._ts_tree_cursor_goto_first_child_for_index_wasm = wasmExports.ts_tree_cursor_goto_first_child_for_index_wasm;
    var _ts_tree_cursor_goto_first_child_for_position_wasm = Module._ts_tree_cursor_goto_first_child_for_position_wasm = wasmExports.ts_tree_cursor_goto_first_child_for_position_wasm;
    var _ts_tree_cursor_goto_next_sibling_wasm = Module._ts_tree_cursor_goto_next_sibling_wasm = wasmExports.ts_tree_cursor_goto_next_sibling_wasm;
    var _ts_tree_cursor_goto_previous_sibling_wasm = Module._ts_tree_cursor_goto_previous_sibling_wasm = wasmExports.ts_tree_cursor_goto_previous_sibling_wasm;
    var _ts_tree_cursor_goto_descendant_wasm = Module._ts_tree_cursor_goto_descendant_wasm = wasmExports.ts_tree_cursor_goto_descendant_wasm;
    var _ts_tree_cursor_goto_parent_wasm = Module._ts_tree_cursor_goto_parent_wasm = wasmExports.ts_tree_cursor_goto_parent_wasm;
    var _ts_tree_cursor_current_node_type_id_wasm = Module._ts_tree_cursor_current_node_type_id_wasm = wasmExports.ts_tree_cursor_current_node_type_id_wasm;
    var _ts_tree_cursor_current_node_state_id_wasm = Module._ts_tree_cursor_current_node_state_id_wasm = wasmExports.ts_tree_cursor_current_node_state_id_wasm;
    var _ts_tree_cursor_current_node_is_named_wasm = Module._ts_tree_cursor_current_node_is_named_wasm = wasmExports.ts_tree_cursor_current_node_is_named_wasm;
    var _ts_tree_cursor_current_node_is_missing_wasm = Module._ts_tree_cursor_current_node_is_missing_wasm = wasmExports.ts_tree_cursor_current_node_is_missing_wasm;
    var _ts_tree_cursor_current_node_id_wasm = Module._ts_tree_cursor_current_node_id_wasm = wasmExports.ts_tree_cursor_current_node_id_wasm;
    var _ts_tree_cursor_start_position_wasm = Module._ts_tree_cursor_start_position_wasm = wasmExports.ts_tree_cursor_start_position_wasm;
    var _ts_tree_cursor_end_position_wasm = Module._ts_tree_cursor_end_position_wasm = wasmExports.ts_tree_cursor_end_position_wasm;
    var _ts_tree_cursor_start_index_wasm = Module._ts_tree_cursor_start_index_wasm = wasmExports.ts_tree_cursor_start_index_wasm;
    var _ts_tree_cursor_end_index_wasm = Module._ts_tree_cursor_end_index_wasm = wasmExports.ts_tree_cursor_end_index_wasm;
    var _ts_tree_cursor_current_field_id_wasm = Module._ts_tree_cursor_current_field_id_wasm = wasmExports.ts_tree_cursor_current_field_id_wasm;
    var _ts_tree_cursor_current_depth_wasm = Module._ts_tree_cursor_current_depth_wasm = wasmExports.ts_tree_cursor_current_depth_wasm;
    var _ts_tree_cursor_current_descendant_index_wasm = Module._ts_tree_cursor_current_descendant_index_wasm = wasmExports.ts_tree_cursor_current_descendant_index_wasm;
    var _ts_tree_cursor_current_node_wasm = Module._ts_tree_cursor_current_node_wasm = wasmExports.ts_tree_cursor_current_node_wasm;
    var _ts_node_symbol_wasm = Module._ts_node_symbol_wasm = wasmExports.ts_node_symbol_wasm;
    var _ts_node_field_name_for_child_wasm = Module._ts_node_field_name_for_child_wasm = wasmExports.ts_node_field_name_for_child_wasm;
    var _ts_node_field_name_for_named_child_wasm = Module._ts_node_field_name_for_named_child_wasm = wasmExports.ts_node_field_name_for_named_child_wasm;
    var _ts_node_children_by_field_id_wasm = Module._ts_node_children_by_field_id_wasm = wasmExports.ts_node_children_by_field_id_wasm;
    var _ts_node_first_child_for_byte_wasm = Module._ts_node_first_child_for_byte_wasm = wasmExports.ts_node_first_child_for_byte_wasm;
    var _ts_node_first_named_child_for_byte_wasm = Module._ts_node_first_named_child_for_byte_wasm = wasmExports.ts_node_first_named_child_for_byte_wasm;
    var _ts_node_grammar_symbol_wasm = Module._ts_node_grammar_symbol_wasm = wasmExports.ts_node_grammar_symbol_wasm;
    var _ts_node_child_count_wasm = Module._ts_node_child_count_wasm = wasmExports.ts_node_child_count_wasm;
    var _ts_node_named_child_count_wasm = Module._ts_node_named_child_count_wasm = wasmExports.ts_node_named_child_count_wasm;
    var _ts_node_child_wasm = Module._ts_node_child_wasm = wasmExports.ts_node_child_wasm;
    var _ts_node_named_child_wasm = Module._ts_node_named_child_wasm = wasmExports.ts_node_named_child_wasm;
    var _ts_node_child_by_field_id_wasm = Module._ts_node_child_by_field_id_wasm = wasmExports.ts_node_child_by_field_id_wasm;
    var _ts_node_next_sibling_wasm = Module._ts_node_next_sibling_wasm = wasmExports.ts_node_next_sibling_wasm;
    var _ts_node_prev_sibling_wasm = Module._ts_node_prev_sibling_wasm = wasmExports.ts_node_prev_sibling_wasm;
    var _ts_node_next_named_sibling_wasm = Module._ts_node_next_named_sibling_wasm = wasmExports.ts_node_next_named_sibling_wasm;
    var _ts_node_prev_named_sibling_wasm = Module._ts_node_prev_named_sibling_wasm = wasmExports.ts_node_prev_named_sibling_wasm;
    var _ts_node_descendant_count_wasm = Module._ts_node_descendant_count_wasm = wasmExports.ts_node_descendant_count_wasm;
    var _ts_node_parent_wasm = Module._ts_node_parent_wasm = wasmExports.ts_node_parent_wasm;
    var _ts_node_child_with_descendant_wasm = Module._ts_node_child_with_descendant_wasm = wasmExports.ts_node_child_with_descendant_wasm;
    var _ts_node_descendant_for_index_wasm = Module._ts_node_descendant_for_index_wasm = wasmExports.ts_node_descendant_for_index_wasm;
    var _ts_node_named_descendant_for_index_wasm = Module._ts_node_named_descendant_for_index_wasm = wasmExports.ts_node_named_descendant_for_index_wasm;
    var _ts_node_descendant_for_position_wasm = Module._ts_node_descendant_for_position_wasm = wasmExports.ts_node_descendant_for_position_wasm;
    var _ts_node_named_descendant_for_position_wasm = Module._ts_node_named_descendant_for_position_wasm = wasmExports.ts_node_named_descendant_for_position_wasm;
    var _ts_node_start_point_wasm = Module._ts_node_start_point_wasm = wasmExports.ts_node_start_point_wasm;
    var _ts_node_end_point_wasm = Module._ts_node_end_point_wasm = wasmExports.ts_node_end_point_wasm;
    var _ts_node_start_index_wasm = Module._ts_node_start_index_wasm = wasmExports.ts_node_start_index_wasm;
    var _ts_node_end_index_wasm = Module._ts_node_end_index_wasm = wasmExports.ts_node_end_index_wasm;
    var _ts_node_to_string_wasm = Module._ts_node_to_string_wasm = wasmExports.ts_node_to_string_wasm;
    var _ts_node_children_wasm = Module._ts_node_children_wasm = wasmExports.ts_node_children_wasm;
    var _ts_node_named_children_wasm = Module._ts_node_named_children_wasm = wasmExports.ts_node_named_children_wasm;
    var _ts_node_descendants_of_type_wasm = Module._ts_node_descendants_of_type_wasm = wasmExports.ts_node_descendants_of_type_wasm;
    var _ts_node_is_named_wasm = Module._ts_node_is_named_wasm = wasmExports.ts_node_is_named_wasm;
    var _ts_node_has_changes_wasm = Module._ts_node_has_changes_wasm = wasmExports.ts_node_has_changes_wasm;
    var _ts_node_has_error_wasm = Module._ts_node_has_error_wasm = wasmExports.ts_node_has_error_wasm;
    var _ts_node_is_error_wasm = Module._ts_node_is_error_wasm = wasmExports.ts_node_is_error_wasm;
    var _ts_node_is_missing_wasm = Module._ts_node_is_missing_wasm = wasmExports.ts_node_is_missing_wasm;
    var _ts_node_is_extra_wasm = Module._ts_node_is_extra_wasm = wasmExports.ts_node_is_extra_wasm;
    var _ts_node_parse_state_wasm = Module._ts_node_parse_state_wasm = wasmExports.ts_node_parse_state_wasm;
    var _ts_node_next_parse_state_wasm = Module._ts_node_next_parse_state_wasm = wasmExports.ts_node_next_parse_state_wasm;
    var _ts_query_matches_wasm = Module._ts_query_matches_wasm = wasmExports.ts_query_matches_wasm;
    var _ts_query_captures_wasm = Module._ts_query_captures_wasm = wasmExports.ts_query_captures_wasm;
    var _memset = Module._memset = wasmExports.memset;
    var _memcpy = Module._memcpy = wasmExports.memcpy;
    var _memmove = Module._memmove = wasmExports.memmove;
    var _iswalpha = Module._iswalpha = wasmExports.iswalpha;
    var _iswblank = Module._iswblank = wasmExports.iswblank;
    var _iswdigit = Module._iswdigit = wasmExports.iswdigit;
    var _iswlower = Module._iswlower = wasmExports.iswlower;
    var _iswupper = Module._iswupper = wasmExports.iswupper;
    var _iswxdigit = Module._iswxdigit = wasmExports.iswxdigit;
    var _memchr = Module._memchr = wasmExports.memchr;
    var _strlen = Module._strlen = wasmExports.strlen;
    var _strcmp = Module._strcmp = wasmExports.strcmp;
    var _strncat = Module._strncat = wasmExports.strncat;
    var _strncpy = Module._strncpy = wasmExports.strncpy;
    var _towlower = Module._towlower = wasmExports.towlower;
    var _towupper = Module._towupper = wasmExports.towupper;
    var _setThrew = wasmExports.setThrew;
    var __emscripten_stack_restore = wasmExports._emscripten_stack_restore;
    var __emscripten_stack_alloc = wasmExports._emscripten_stack_alloc;
    var _emscripten_stack_get_current = wasmExports.emscripten_stack_get_current;
    var ___wasm_apply_data_relocs = wasmExports.__wasm_apply_data_relocs;
    Module.setValue = setValue;
    Module.getValue = getValue;
    Module.UTF8ToString = UTF8ToString;
    Module.stringToUTF8 = stringToUTF8;
    Module.lengthBytesUTF8 = lengthBytesUTF8;
    Module.AsciiToString = AsciiToString;
    Module.stringToUTF16 = stringToUTF16;
    Module.loadWebAssemblyModule = loadWebAssemblyModule;
    function callMain(A = []) {
      var B = resolveGlobalSymbol("main").sym;
      if (!B) {
        return;
      }
      A.unshift(thisProgram);
      var Q = A.length;
      var Z = stackAlloc((Q + 1) * 4);
      var G = Z;
      A.forEach(I => {
        LE_HEAP_STORE_U32((G >> 2) * 4, stringToUTF8OnStack(I));
        G += 4;
      });
      LE_HEAP_STORE_U32((G >> 2) * 4, 0);
      try {
        var Y = B(Q, Z);
        exitJS(Y, true);
        return Y;
      } catch (I) {
        return handleException(I);
      }
    }
    p0(callMain, "callMain");
    function run(A = arguments_) {
      if (runDependencies > 0) {
        dependenciesFulfilled = run;
        return;
      }
      preRun();
      if (runDependencies > 0) {
        dependenciesFulfilled = run;
        return;
      }
      function B() {
        Module.calledRun = true;
        if (ABORT) {
          return;
        }
        initRuntime();
        preMain();
        readyPromiseResolve(Module);
        Module.onRuntimeInitialized?.();
        var Q = Module.noInitialRun;
        if (!Q) {
          callMain(A);
        }
        postRun();
      }
      p0(B, "doRun");
      if (Module.setStatus) {
        Module.setStatus("Running...");
        setTimeout(() => {
          setTimeout(() => Module.setStatus(""), 1);
          B();
        }, 1);
      } else {
        B();
      }
    }
    p0(run, "run");
    if (Module.preInit) {
      if (typeof Module.preInit == "function") {
        Module.preInit = [Module.preInit];
      }
      while (Module.preInit.length > 0) {
        Module.preInit.pop()();
      }
    }
    run();
    moduleRtn = readyPromise;
    return moduleRtn;
  };
}