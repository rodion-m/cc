zn2 => {
  Object.defineProperty(zn2, "__esModule", {
    value: true
  });
  zn2.AuthClient = zn2.DEFAULT_EAGER_REFRESH_THRESHOLD_MILLIS = zn2.DEFAULT_UNIVERSE = undefined;
  var XE6 = X1("events");
  var Vn2 = zw();
  var Kn2 = P31();
  var FE6 = Kx();
  zn2.DEFAULT_UNIVERSE = "googleapis.com";
  zn2.DEFAULT_EAGER_REFRESH_THRESHOLD_MILLIS = 300000;
  class Hn2 extends XE6.EventEmitter {
    constructor(A = {}) {
      super();
      this.credentials = {};
      this.eagerRefreshThresholdMillis = zn2.DEFAULT_EAGER_REFRESH_THRESHOLD_MILLIS;
      this.forceRefreshOnFailure = false;
      this.universeDomain = zn2.DEFAULT_UNIVERSE;
      let I = FE6.originalOrCamelOptions(A);
      this.apiKey = A.apiKey;
      this.projectId = I.get("project_id") ?? null;
      this.quotaProjectId = I.get("quota_project_id");
      this.credentials = I.get("credentials") ?? {};
      this.universeDomain = I.get("universe_domain") ?? zn2.DEFAULT_UNIVERSE;
      this.transporter = A.transporter ?? new Kn2.DefaultTransporter();
      if (A.transporterOptions) {
        this.transporter.defaults = A.transporterOptions;
      }
      if (A.eagerRefreshThresholdMillis) {
        this.eagerRefreshThresholdMillis = A.eagerRefreshThresholdMillis;
      }
      this.forceRefreshOnFailure = A.forceRefreshOnFailure ?? false;
    }
    get gaxios() {
      if (this.transporter instanceof Vn2.Gaxios) {
        return this.transporter;
      } else if (this.transporter instanceof Kn2.DefaultTransporter) {
        return this.transporter.instance;
      } else if ("instance" in this.transporter && this.transporter.instance instanceof Vn2.Gaxios) {
        return this.transporter.instance;
      }
      return null;
    }
    setCredentials(A) {
      this.credentials = A;
    }
    addSharedMetadataHeaders(A) {
      if (!A["x-goog-user-project"] && this.quotaProjectId) {
        A["x-goog-user-project"] = this.quotaProjectId;
      }
      return A;
    }
    static get RETRY_CONFIG() {
      return {
        retry: true,
        retryConfig: {
          httpMethodsToRetry: ["GET", "PUT", "POST", "HEAD", "OPTIONS", "DELETE"]
        }
      };
    }
  }
  zn2.AuthClient = Hn2;
}