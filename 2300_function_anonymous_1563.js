Mi2 => {
  Object.defineProperty(Mi2, "__esModule", {
    value: true
  });
  Mi2.GCE_LINUX_BIOS_PATHS = undefined;
  Mi2.isGoogleCloudServerless = wi2;
  Mi2.isGoogleComputeEngineLinux = qi2;
  Mi2.isGoogleComputeEngineMACAddress = Ni2;
  Mi2.isGoogleComputeEngine = Li2;
  Mi2.detectGCPResidency = eC6;
  var Ei2 = X1("fs");
  var $i2 = X1("os");
  Mi2.GCE_LINUX_BIOS_PATHS = {
    BIOS_DATE: "/sys/class/dmi/id/bios_date",
    BIOS_VENDOR: "/sys/class/dmi/id/bios_vendor"
  };
  var tC6 = /^42:01/;
  function wi2() {
    return !!process.env.CLOUD_RUN_JOB || !!process.env.FUNCTION_NAME || !!process.env.K_SERVICE;
  }
  function qi2() {
    if ($i2.platform() !== "linux") {
      return false;
    }
    try {
      Ei2.statSync(Mi2.GCE_LINUX_BIOS_PATHS.BIOS_DATE);
      let A = Ei2.readFileSync(Mi2.GCE_LINUX_BIOS_PATHS.BIOS_VENDOR, "utf8");
      return /Google/.test(A);
    } catch (A) {
      return false;
    }
  }
  function Ni2() {
    let A = $i2.networkInterfaces();
    for (let B of Object.values(A)) {
      if (!B) {
        continue;
      }
      for (let {
        mac: Q
      } of B) {
        if (tC6.test(Q)) {
          return true;
        }
      }
    }
    return false;
  }
  function Li2() {
    return qi2() || Ni2();
  }
  function eC6() {
    return wi2() || Li2();
  }
}