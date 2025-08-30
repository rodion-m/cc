class u$A {
    constructor(A) {
      this.options = A;
      this.currentNode = null;
      this.tagsNodeStack = [];
      this.docTypeEntities = {};
      this.lastEntities = {
        apos: {
          regex: /&(apos|#39|#x27);/g,
          val: "'"
        },
        gt: {
          regex: /&(gt|#62|#x3E);/g,
          val: ">"
        },
        lt: {
          regex: /&(lt|#60|#x3C);/g,
          val: "<"
        },
        quot: {
          regex: /&(quot|#34|#x22);/g,
          val: "\""
        }
      };
      this.ampEntity = {
        regex: /&(amp|#38|#x26);/g,
        val: "&"
      };
      this.htmlEntities = {
        space: {
          regex: /&(nbsp|#160);/g,
          val: " "
        },
        cent: {
          regex: /&(cent|#162);/g,
          val: "¢"
        },
        pound: {
          regex: /&(pound|#163);/g,
          val: "£"
        },
        yen: {
          regex: /&(yen|#165);/g,
          val: "¥"
        },
        euro: {
          regex: /&(euro|#8364);/g,
          val: "€"
        },
        copyright: {
          regex: /&(copy|#169);/g,
          val: "©"
        },
        reg: {
          regex: /&(reg|#174);/g,
          val: "®"
        },
        inr: {
          regex: /&(inr|#8377);/g,
          val: "₹"
        },
        num_dec: {
          regex: /&#([0-9]{1,7});/g,
          val: (B, Q) => String.fromCharCode(Number.parseInt(Q, 10))
        },
        num_hex: {
          regex: /&#x([0-9a-fA-F]{1,6});/g,
          val: (B, Q) => String.fromCharCode(Number.parseInt(Q, 16))
        }
      };
      this.addExternalEntities = oE9;
      this.parseXml = Q$9;
      this.parseTextData = tE9;
      this.resolveNameSpace = eE9;
      this.buildAttributesMap = B$9;
      this.isItStopNode = I$9;
      this.replaceEntitiesValue = G$9;
      this.readStopNodeData = J$9;
      this.saveTextToParentTag = Y$9;
      this.addChild = Z$9;
    }
  }