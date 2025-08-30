Qn0 => {
  var {
    _optionalChain: Sf
  } = EA();
  Object.defineProperty(Qn0, "__esModule", {
    value: true
  });
  var kRQ = X1("child_process");
  var ai0 = X1("fs");
  var BC = X1("os");
  var _RQ = X1("path");
  var si0 = X1("util");
  var ri0 = j9();
  var oi0 = si0.promisify(ai0.readFile);
  var ti0 = si0.promisify(ai0.readdir);
  var ei0 = "Context";
  var xRQ = (A = {}) => {
    let B;
    let Q = {
      app: true,
      os: true,
      device: true,
      culture: true,
      cloudResource: true,
      ...A
    };
    async function Z(Y) {
      if (B === undefined) {
        B = G();
      }
      let I = bRQ(await B);
      Y.contexts = {
        ...Y.contexts,
        app: {
          ...I.app,
          ...Sf([Y, "access", W => W.contexts, "optionalAccess", W => W.app])
        },
        os: {
          ...I.os,
          ...Sf([Y, "access", W => W.contexts, "optionalAccess", W => W.os])
        },
        device: {
          ...I.device,
          ...Sf([Y, "access", W => W.contexts, "optionalAccess", W => W.device])
        },
        culture: {
          ...I.culture,
          ...Sf([Y, "access", W => W.contexts, "optionalAccess", W => W.culture])
        },
        cloud_resource: {
          ...I.cloud_resource,
          ...Sf([Y, "access", W => W.contexts, "optionalAccess", W => W.cloud_resource])
        }
      };
      return Y;
    }
    async function G() {
      let Y = {};
      if (Q.os) {
        Y.os = await fRQ();
      }
      if (Q.app) {
        Y.app = gRQ();
      }
      if (Q.device) {
        Y.device = Bn0(Q.device);
      }
      if (Q.culture) {
        let I = hRQ();
        if (I) {
          Y.culture = I;
        }
      }
      if (Q.cloudResource) {
        Y.cloud_resource = pRQ();
      }
      return Y;
    }
    return {
      name: ei0,
      setupOnce() {},
      processEvent(Y) {
        return Z(Y);
      }
    };
  };
  var An0 = ri0.defineIntegration(xRQ);
  var vRQ = ri0.convertIntegrationFnToClass(ei0, An0);
  function bRQ(A) {
    if (Sf([A, "optionalAccess", B => B.app, "optionalAccess", B => B.app_memory])) {
      A.app.app_memory = process.memoryUsage().rss;
    }
    if (Sf([A, "optionalAccess", B => B.device, "optionalAccess", B => B.free_memory])) {
      A.device.free_memory = BC.freemem();
    }
    return A;
  }
  async function fRQ() {
    let A = BC.platform();
    switch (A) {
      case "darwin":
        return cRQ();
      case "linux":
        return lRQ();
      default:
        return {
          name: uRQ[A] || A,
          version: BC.release()
        };
    }
  }
  function hRQ() {
    try {
      if (typeof process.versions.icu !== "string") {
        return;
      }
      let A = new Date(900000000);
      if (new Intl.DateTimeFormat("es", {
        month: "long"
      }).format(A) === "enero") {
        let Q = Intl.DateTimeFormat().resolvedOptions();
        return {
          locale: Q.locale,
          timezone: Q.timeZone
        };
      }
    } catch (A) {}
    return;
  }
  function gRQ() {
    let A = process.memoryUsage().rss;
    return {
      app_start_time: new Date(Date.now() - process.uptime() * 1000).toISOString(),
      app_memory: A
    };
  }
  function Bn0(A) {
    let B = {};
    let Q;
    try {
      Q = BC.uptime && BC.uptime();
    } catch (Z) {}
    if (typeof Q === "number") {
      B.boot_time = new Date(Date.now() - Q * 1000).toISOString();
    }
    B.arch = BC.arch();
    if (A === true || A.memory) {
      B.memory_size = BC.totalmem();
      B.free_memory = BC.freemem();
    }
    if (A === true || A.cpu) {
      let Z = BC.cpus();
      if (Z && Z.length) {
        let G = Z[0];
        B.processor_count = Z.length;
        B.cpu_description = G.model;
        B.processor_frequency = G.speed;
      }
    }
    return B;
  }
  var uRQ = {
    aix: "IBM AIX",
    freebsd: "FreeBSD",
    openbsd: "OpenBSD",
    sunos: "SunOS",
    win32: "Windows"
  };
  var mRQ = [{
    name: "fedora-release",
    distros: ["Fedora"]
  }, {
    name: "redhat-release",
    distros: ["Red Hat Linux", "Centos"]
  }, {
    name: "redhat_version",
    distros: ["Red Hat Linux"]
  }, {
    name: "SuSE-release",
    distros: ["SUSE Linux"]
  }, {
    name: "lsb-release",
    distros: ["Ubuntu Linux", "Arch Linux"]
  }, {
    name: "debian_version",
    distros: ["Debian"]
  }, {
    name: "debian_release",
    distros: ["Debian"]
  }, {
    name: "arch-release",
    distros: ["Arch Linux"]
  }, {
    name: "gentoo-release",
    distros: ["Gentoo Linux"]
  }, {
    name: "novell-release",
    distros: ["SUSE Linux"]
  }, {
    name: "alpine-release",
    distros: ["Alpine Linux"]
  }];
  var dRQ = {
    alpine: A => A,
    arch: A => tq(/distrib_release=(.*)/, A),
    centos: A => tq(/release ([^ ]+)/, A),
    debian: A => A,
    fedora: A => tq(/release (..)/, A),
    mint: A => tq(/distrib_release=(.*)/, A),
    red: A => tq(/release ([^ ]+)/, A),
    suse: A => tq(/VERSION = (.*)\n/, A),
    ubuntu: A => tq(/distrib_release=(.*)/, A)
  };
  function tq(A, B) {
    let Q = A.exec(B);
    if (Q) {
      return Q[1];
    } else {
      return undefined;
    }
  }
  async function cRQ() {
    let A = {
      kernel_version: BC.release(),
      name: "Mac OS X",
      version: `10.${Number(BC.release().split(".")[0]) - 4}`
    };
    try {
      let B = await new Promise((Q, Z) => {
        kRQ.execFile("/usr/bin/sw_vers", (G, Y) => {
          if (G) {
            Z(G);
            return;
          }
          Q(Y);
        });
      });
      A.name = tq(/^ProductName:\s+(.*)$/m, B);
      A.version = tq(/^ProductVersion:\s+(.*)$/m, B);
      A.build = tq(/^BuildVersion:\s+(.*)$/m, B);
    } catch (B) {}
    return A;
  }
  function ni0(A) {
    return A.split(" ")[0].toLowerCase();
  }
  async function lRQ() {
    let A = {
      kernel_version: BC.release(),
      name: "Linux"
    };
    try {
      let B = await ti0("/etc");
      let Q = mRQ.find(W => B.includes(W.name));
      if (!Q) {
        return A;
      }
      let Z = _RQ.join("/etc", Q.name);
      let G = (await oi0(Z, {
        encoding: "utf-8"
      })).toLowerCase();
      let {
        distros: Y
      } = Q;
      A.name = Y.find(W => G.indexOf(ni0(W)) >= 0) || Y[0];
      let I = ni0(A.name);
      A.version = dRQ[I](G);
    } catch (B) {}
    return A;
  }
  function pRQ() {
    if (process.env.VERCEL) {
      return {
        "cloud.provider": "vercel",
        "cloud.region": process.env.VERCEL_REGION
      };
    } else if (process.env.AWS_REGION) {
      return {
        "cloud.provider": "aws",
        "cloud.region": process.env.AWS_REGION,
        "cloud.platform": process.env.AWS_EXECUTION_ENV
      };
    } else if (process.env.GCP_PROJECT) {
      return {
        "cloud.provider": "gcp"
      };
    } else if (process.env.ALIYUN_REGION_ID) {
      return {
        "cloud.provider": "alibaba_cloud",
        "cloud.region": process.env.ALIYUN_REGION_ID
      };
    } else if (process.env.WEBSITE_SITE_NAME && process.env.REGION_NAME) {
      return {
        "cloud.provider": "azure",
        "cloud.region": process.env.REGION_NAME
      };
    } else if (process.env.IBM_CLOUD_REGION) {
      return {
        "cloud.provider": "ibm_cloud",
        "cloud.region": process.env.IBM_CLOUD_REGION
      };
    } else if (process.env.TENCENTCLOUD_REGION) {
      return {
        "cloud.provider": "tencent_cloud",
        "cloud.region": process.env.TENCENTCLOUD_REGION,
        "cloud.account.id": process.env.TENCENTCLOUD_APPID,
        "cloud.availability_zone": process.env.TENCENTCLOUD_ZONE
      };
    } else if (process.env.NETLIFY) {
      return {
        "cloud.provider": "netlify"
      };
    } else if (process.env.FLY_REGION) {
      return {
        "cloud.provider": "fly.io",
        "cloud.region": process.env.FLY_REGION
      };
    } else if (process.env.DYNO) {
      return {
        "cloud.provider": "heroku"
      };
    } else {
      return;
    }
  }
  Qn0.Context = vRQ;
  Qn0.getDeviceContext = Bn0;
  Qn0.nodeContextIntegration = An0;
  Qn0.readDirAsync = ti0;
  Qn0.readFileAsync = oi0;
}