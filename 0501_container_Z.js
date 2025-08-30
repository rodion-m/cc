class Z extends Q {
        constructor(G, Y, I) {
          super(G);
          if (Y == null) {
            throw new Error("Missing DTD notation name. " + this.debugInfo(Y));
          }
          if (!I.pubID && !I.sysID) {
            throw new Error("Public or system identifiers are required for an external entity. " + this.debugInfo(Y));
          }
          this.name = this.stringify.name(Y);
          this.type = A.NotationDeclaration;
          if (I.pubID != null) {
            this.pubID = this.stringify.dtdPubID(I.pubID);
          }
          if (I.sysID != null) {
            this.sysID = this.stringify.dtdSysID(I.sysID);
          }
        }
        toString(G) {
          return this.options.writer.dtdNotation(this, this.options.writer.filterOptions(G));
        }
      }