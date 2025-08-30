DjA => {
  Object.defineProperty(DjA, "__esModule", {
    value: true
  });
  DjA.ruleSet = undefined;
  var KjA = "required";
  var hN = "fn";
  var gN = "argv";
  var gn = "ref";
  var QjA = true;
  var ZjA = "isSet";
  var G41 = "booleanEquals";
  var hn = "error";
  var Z41 = "endpoint";
  var oF = "tree";
  var x00 = "PartitionResult";
  var GjA = {
    [KjA]: false,
    type: "String"
  };
  var YjA = {
    [KjA]: true,
    default: false,
    type: "Boolean"
  };
  var IjA = {
    [gn]: "Endpoint"
  };
  var HjA = {
    [hN]: G41,
    [gN]: [{
      [gn]: "UseFIPS"
    }, true]
  };
  var zjA = {
    [hN]: G41,
    [gN]: [{
      [gn]: "UseDualStack"
    }, true]
  };
  var fN = {};
  var WjA = {
    [hN]: "getAttr",
    [gN]: [{
      [gn]: x00
    }, "supportsFIPS"]
  };
  var JjA = {
    [hN]: G41,
    [gN]: [true, {
      [hN]: "getAttr",
      [gN]: [{
        [gn]: x00
      }, "supportsDualStack"]
    }]
  };
  var XjA = [HjA];
  var FjA = [zjA];
  var VjA = [{
    [gn]: "Region"
  }];
  var Vv9 = {
    version: "1.0",
    parameters: {
      Region: GjA,
      UseDualStack: YjA,
      UseFIPS: YjA,
      Endpoint: GjA
    },
    rules: [{
      conditions: [{
        [hN]: ZjA,
        [gN]: [IjA]
      }],
      rules: [{
        conditions: XjA,
        error: "Invalid Configuration: FIPS and custom endpoint are not supported",
        type: hn
      }, {
        rules: [{
          conditions: FjA,
          error: "Invalid Configuration: Dualstack and custom endpoint are not supported",
          type: hn
        }, {
          endpoint: {
            url: IjA,
            properties: fN,
            headers: fN
          },
          type: Z41
        }],
        type: oF
      }],
      type: oF
    }, {
      rules: [{
        conditions: [{
          [hN]: ZjA,
          [gN]: VjA
        }],
        rules: [{
          conditions: [{
            [hN]: "aws.partition",
            [gN]: VjA,
            assign: x00
          }],
          rules: [{
            conditions: [HjA, zjA],
            rules: [{
              conditions: [{
                [hN]: G41,
                [gN]: [QjA, WjA]
              }, JjA],
              rules: [{
                rules: [{
                  endpoint: {
                    url: "https://bedrock-fips.{Region}.{PartitionResult#dualStackDnsSuffix}",
                    properties: fN,
                    headers: fN
                  },
                  type: Z41
                }],
                type: oF
              }],
              type: oF
            }, {
              error: "FIPS and DualStack are enabled, but this partition does not support one or both",
              type: hn
            }],
            type: oF
          }, {
            conditions: XjA,
            rules: [{
              conditions: [{
                [hN]: G41,
                [gN]: [WjA, QjA]
              }],
              rules: [{
                rules: [{
                  endpoint: {
                    url: "https://bedrock-fips.{Region}.{PartitionResult#dnsSuffix}",
                    properties: fN,
                    headers: fN
                  },
                  type: Z41
                }],
                type: oF
              }],
              type: oF
            }, {
              error: "FIPS is enabled but this partition does not support FIPS",
              type: hn
            }],
            type: oF
          }, {
            conditions: FjA,
            rules: [{
              conditions: [JjA],
              rules: [{
                rules: [{
                  endpoint: {
                    url: "https://bedrock.{Region}.{PartitionResult#dualStackDnsSuffix}",
                    properties: fN,
                    headers: fN
                  },
                  type: Z41
                }],
                type: oF
              }],
              type: oF
            }, {
              error: "DualStack is enabled but this partition does not support DualStack",
              type: hn
            }],
            type: oF
          }, {
            rules: [{
              endpoint: {
                url: "https://bedrock.{Region}.{PartitionResult#dnsSuffix}",
                properties: fN,
                headers: fN
              },
              type: Z41
            }],
            type: oF
          }],
          type: oF
        }],
        type: oF
      }, {
        error: "Invalid Configuration: Missing Region",
        type: hn
      }],
      type: oF
    }]
  };
  DjA.ruleSet = Vv9;
}