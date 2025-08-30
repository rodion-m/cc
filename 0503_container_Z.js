class Z extends B {
        constructor(G, Y) {
          super(G);
          if (Y == null) {
            throw new Error("Missing element text. " + this.debugInfo());
          }
          this.name = "#text";
          this.type = A.Text;
          this.value = this.stringify.text(Y);
        }
        clone() {
          return Object.create(this);
        }
        toString(G) {
          return this.options.writer.text(this, this.options.writer.filterOptions(G));
        }
        splitText(G) {
          throw new Error("This DOM method is not implemented." + this.debugInfo());
        }
        replaceWholeText(G) {
          throw new Error("This DOM method is not implemented." + this.debugInfo());
        }
      }