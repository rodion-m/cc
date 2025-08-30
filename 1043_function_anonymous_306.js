Ws0 => {
  Object.defineProperty(Ws0, "__esModule", {
    value: true
  });
  var AN = EA();
  var zyQ = Is0();
  var bf = NB1();
  var ij = AN.GLOBAL_OBJ;
  class LB1 {
    static __initStatic() {
      this.id = "Offline";
    }
    constructor(A = {}) {
      this.name = LB1.id;
      this.maxStoredEvents = A.maxStoredEvents || 30;
      this.offlineEventStore = zyQ.createInstance({
        name: "sentry/offlineEventStore"
      });
    }
    setupOnce(A, B) {
      this.hub = B();
      if ("addEventListener" in ij) {
        ij.addEventListener("online", () => {
          this._sendEvents().catch(() => {
            if (bf.DEBUG_BUILD) {
              AN.logger.warn("could not send cached events");
            }
          });
        });
      }
      let Q = Z => {
        if (this.hub && this.hub.getIntegration(LB1)) {
          if ("navigator" in ij && "onLine" in ij.navigator && !ij.navigator.onLine) {
            if (bf.DEBUG_BUILD) {
              AN.logger.log("Event dropped due to being a offline - caching instead");
            }
            this._cacheEvent(Z).then(G => this._enforceMaxEvents()).catch(G => {
              if (bf.DEBUG_BUILD) {
                AN.logger.warn("could not cache event while offline");
              }
            });
            return null;
          }
        }
        return Z;
      };
      Q.id = this.name;
      A(Q);
      if ("navigator" in ij && "onLine" in ij.navigator && ij.navigator.onLine) {
        this._sendEvents().catch(() => {
          if (bf.DEBUG_BUILD) {
            AN.logger.warn("could not send cached events");
          }
        });
      }
    }
    async _cacheEvent(A) {
      return this.offlineEventStore.setItem(AN.uuid4(), AN.normalize(A));
    }
    async _enforceMaxEvents() {
      let A = [];
      return this.offlineEventStore.iterate((B, Q, Z) => {
        A.push({
          cacheKey: Q,
          event: B
        });
      }).then(() => this._purgeEvents(A.sort((B, Q) => (Q.event.timestamp || 0) - (B.event.timestamp || 0)).slice(this.maxStoredEvents < A.length ? this.maxStoredEvents : A.length).map(B => B.cacheKey))).catch(B => {
        if (bf.DEBUG_BUILD) {
          AN.logger.warn("could not enforce max events");
        }
      });
    }
    async _purgeEvent(A) {
      return this.offlineEventStore.removeItem(A);
    }
    async _purgeEvents(A) {
      return Promise.all(A.map(B => this._purgeEvent(B))).then();
    }
    async _sendEvents() {
      return this.offlineEventStore.iterate((A, B, Q) => {
        if (this.hub) {
          this.hub.captureEvent(A);
          this._purgeEvent(B).catch(Z => {
            if (bf.DEBUG_BUILD) {
              AN.logger.warn("could not purge event from cache");
            }
          });
        } else if (bf.DEBUG_BUILD) {
          AN.logger.warn("no hub found - could not send cached event");
        }
      });
    }
  }
  LB1.__initStatic();
  Ws0.Offline = LB1;
}