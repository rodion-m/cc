Rl0 => {
  var {
    _optionalChain: mj
  } = EA();
  Object.defineProperty(Rl0, "__esModule", {
    value: true
  });
  var IB1 = EA();
  var Ol0 = EK();
  var NqQ = uj();
  var LqQ = ["aggregate", "bulkWrite", "countDocuments", "createIndex", "createIndexes", "deleteMany", "deleteOne", "distinct", "drop", "dropIndex", "dropIndexes", "estimatedDocumentCount", "find", "findOne", "findOneAndDelete", "findOneAndReplace", "findOneAndUpdate", "indexes", "indexExists", "indexInformation", "initializeOrderedBulkOp", "insertMany", "insertOne", "isCapped", "mapReduce", "options", "parallelCollectionScan", "rename", "replaceOne", "stats", "updateMany", "updateOne"];
  var MqQ = {
    bulkWrite: ["operations"],
    countDocuments: ["query"],
    createIndex: ["fieldOrSpec"],
    createIndexes: ["indexSpecs"],
    deleteMany: ["filter"],
    deleteOne: ["filter"],
    distinct: ["key", "query"],
    dropIndex: ["indexName"],
    find: ["query"],
    findOne: ["query"],
    findOneAndDelete: ["filter"],
    findOneAndReplace: ["filter", "replacement"],
    findOneAndUpdate: ["filter", "update"],
    indexExists: ["indexes"],
    insertMany: ["docs"],
    insertOne: ["doc"],
    mapReduce: ["map", "reduce"],
    rename: ["newName"],
    replaceOne: ["filter", "doc"],
    updateMany: ["filter", "update"],
    updateOne: ["filter", "update"]
  };
  function OqQ(A) {
    return A && typeof A === "object" && A.once && typeof A.once === "function";
  }
  class NV1 {
    static __initStatic() {
      this.id = "Mongo";
    }
    constructor(A = {}) {
      this.name = NV1.id;
      this._operations = Array.isArray(A.operations) ? A.operations : LqQ;
      this._describeOperations = "describeOperations" in A ? A.describeOperations : true;
      this._useMongoose = !!A.useMongoose;
    }
    loadDependency() {
      let A = this._useMongoose ? "mongoose" : "mongodb";
      return this._module = this._module || IB1.loadModule(A);
    }
    setupOnce(A, B) {
      if (NqQ.shouldDisableAutoInstrumentation(B)) {
        if (Ol0.DEBUG_BUILD) {
          IB1.logger.log("Mongo Integration is skipped because of instrumenter configuration.");
        }
        return;
      }
      let Q = this.loadDependency();
      if (!Q) {
        let Z = this._useMongoose ? "mongoose" : "mongodb";
        if (Ol0.DEBUG_BUILD) {
          IB1.logger.error(`Mongo Integration was unable to require \`${Z}\` package.`);
        }
        return;
      }
      this._instrumentOperations(Q.Collection, this._operations, B);
    }
    _instrumentOperations(A, B, Q) {
      B.forEach(Z => this._patchOperation(A, Z, Q));
    }
    _patchOperation(A, B, Q) {
      if (!(B in A.prototype)) {
        return;
      }
      let Z = this._getSpanContextFromOperationArguments.bind(this);
      IB1.fill(A.prototype, B, function (G) {
        return function (...Y) {
          let I = Y[Y.length - 1];
          let W = Q();
          let J = W.getScope();
          let X = W.getClient();
          let F = J.getSpan();
          let V = mj([X, "optionalAccess", H => H.getOptions, "call", H => H(), "access", H => H.sendDefaultPii]);
          if (typeof I !== "function" || B === "mapReduce" && Y.length === 2) {
            let H = mj([F, "optionalAccess", D => D.startChild, "call", D => D(Z(this, B, Y, V))]);
            let z = G.call(this, ...Y);
            if (IB1.isThenable(z)) {
              return z.then(D => {
                mj([H, "optionalAccess", C => C.end, "call", C => C()]);
                return D;
              });
            } else if (OqQ(z)) {
              let D = z;
              try {
                D.once("close", () => {
                  mj([H, "optionalAccess", C => C.end, "call", C => C()]);
                });
              } catch (C) {
                mj([H, "optionalAccess", w => w.end, "call", w => w()]);
              }
              return D;
            } else {
              mj([H, "optionalAccess", D => D.end, "call", D => D()]);
              return z;
            }
          }
          let K = mj([F, "optionalAccess", H => H.startChild, "call", H => H(Z(this, B, Y.slice(0, -1)))]);
          return G.call(this, ...Y.slice(0, -1), function (H, z) {
            mj([K, "optionalAccess", D => D.end, "call", D => D()]);
            I(H, z);
          });
        };
      });
    }
    _getSpanContextFromOperationArguments(A, B, Q, Z = false) {
      let G = {
        "db.system": "mongodb",
        "db.name": A.dbName,
        "db.operation": B,
        "db.mongodb.collection": A.collectionName
      };
      let Y = {
        op: "db",
        origin: "auto.db.mongo",
        description: B,
        data: G
      };
      let I = MqQ[B];
      let W = Array.isArray(this._describeOperations) ? this._describeOperations.includes(B) : this._describeOperations;
      if (!I || !W || !Z) {
        return Y;
      }
      try {
        if (B === "mapReduce") {
          let [J, X] = Q;
          G[I[0]] = typeof J === "string" ? J : J.name || "<anonymous>";
          G[I[1]] = typeof X === "string" ? X : X.name || "<anonymous>";
        } else {
          for (let J = 0; J < I.length; J++) {
            G[`db.mongodb.${I[J]}`] = JSON.stringify(Q[J]);
          }
        }
      } catch (J) {}
      return Y;
    }
  }
  NV1.__initStatic();
  Rl0.Mongo = NV1;
}