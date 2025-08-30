Sl0 => {
  Object.defineProperty(Sl0, "__esModule", {
    value: true
  });
  var cl1 = j9();
  var Pl0 = EA();
  var TqQ = EK();
  var PqQ = uj();
  function SqQ(A) {
    return !!A && !!A.$use;
  }
  class LV1 {
    static __initStatic() {
      this.id = "Prisma";
    }
    constructor(A = {}) {
      this.name = LV1.id;
      if (SqQ(A.client) && !A.client._sentryInstrumented) {
        Pl0.addNonEnumerableProperty(A.client, "_sentryInstrumented", true);
        let B = {};
        try {
          let Q = A.client._engineConfig;
          if (Q) {
            let {
              activeProvider: Z,
              clientVersion: G
            } = Q;
            if (Z) {
              B["db.system"] = Z;
            }
            if (G) {
              B["db.prisma.version"] = G;
            }
          }
        } catch (Q) {}
        A.client.$use((Q, Z) => {
          if (PqQ.shouldDisableAutoInstrumentation(cl1.getCurrentHub)) {
            return Z(Q);
          }
          let {
            action: G,
            model: Y
          } = Q;
          return cl1.startSpan({
            name: Y ? `${Y} ${G}` : G,
            onlyIfParent: true,
            op: "db.prisma",
            attributes: {
              [cl1.SEMANTIC_ATTRIBUTE_SENTRY_ORIGIN]: "auto.db.prisma"
            },
            data: {
              ...B,
              "db.operation": G
            }
          }, () => Z(Q));
        });
      } else if (TqQ.DEBUG_BUILD) {
        Pl0.logger.warn("Unsupported Prisma client provided to PrismaIntegration. Provided client:", A.client);
      }
    }
    setupOnce() {}
  }
  LV1.__initStatic();
  Sl0.Prisma = LV1;
}