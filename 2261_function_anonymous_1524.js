km2 => {
  Object.defineProperty(km2, "__esModule", {
    value: true
  });
  km2.ruleSet = undefined;
  var Sm2 = "required";
  var tL = "fn";
  var eL = "argv";
  var qt = "ref";
  var $m2 = true;
  var wm2 = "isSet";
  var z31 = "booleanEquals";
  var wt = "error";
  var H31 = "endpoint";
  var FV = "tree";
  var eX0 = "PartitionResult";
  var qm2 = {
    [Sm2]: false,
    type: "String"
  };
  var Nm2 = {
    [Sm2]: true,
    default: false,
    type: "Boolean"
  };
  var Lm2 = {
    [qt]: "Endpoint"
  };
  var jm2 = {
    [tL]: z31,
    [eL]: [{
      [qt]: "UseFIPS"
    }, true]
  };
  var ym2 = {
    [tL]: z31,
    [eL]: [{
      [qt]: "UseDualStack"
    }, true]
  };
  var oL = {};
  var Mm2 = {
    [tL]: "getAttr",
    [eL]: [{
      [qt]: eX0
    }, "supportsFIPS"]
  };
  var Om2 = {
    [tL]: z31,
    [eL]: [true, {
      [tL]: "getAttr",
      [eL]: [{
        [qt]: eX0
      }, "supportsDualStack"]
    }]
  };
  var Rm2 = [jm2];
  var Tm2 = [ym2];
  var Pm2 = [{
    [qt]: "Region"
  }];
  var SJ6 = {
    version: "1.0",
    parameters: {
      Region: qm2,
      UseDualStack: Nm2,
      UseFIPS: Nm2,
      Endpoint: qm2
    },
    rules: [{
      conditions: [{
        [tL]: wm2,
        [eL]: [Lm2]
      }],
      rules: [{
        conditions: Rm2,
        error: "Invalid Configuration: FIPS and custom endpoint are not supported",
        type: wt
      }, {
        rules: [{
          conditions: Tm2,
          error: "Invalid Configuration: Dualstack and custom endpoint are not supported",
          type: wt
        }, {
          endpoint: {
            url: Lm2,
            properties: oL,
            headers: oL
          },
          type: H31
        }],
        type: FV
      }],
      type: FV
    }, {
      rules: [{
        conditions: [{
          [tL]: wm2,
          [eL]: Pm2
        }],
        rules: [{
          conditions: [{
            [tL]: "aws.partition",
            [eL]: Pm2,
            assign: eX0
          }],
          rules: [{
            conditions: [jm2, ym2],
            rules: [{
              conditions: [{
                [tL]: z31,
                [eL]: [$m2, Mm2]
              }, Om2],
              rules: [{
                rules: [{
                  endpoint: {
                    url: "https://bedrock-runtime-fips.{Region}.{PartitionResult#dualStackDnsSuffix}",
                    properties: oL,
                    headers: oL
                  },
                  type: H31
                }],
                type: FV
              }],
              type: FV
            }, {
              error: "FIPS and DualStack are enabled, but this partition does not support one or both",
              type: wt
            }],
            type: FV
          }, {
            conditions: Rm2,
            rules: [{
              conditions: [{
                [tL]: z31,
                [eL]: [Mm2, $m2]
              }],
              rules: [{
                rules: [{
                  endpoint: {
                    url: "https://bedrock-runtime-fips.{Region}.{PartitionResult#dnsSuffix}",
                    properties: oL,
                    headers: oL
                  },
                  type: H31
                }],
                type: FV
              }],
              type: FV
            }, {
              error: "FIPS is enabled but this partition does not support FIPS",
              type: wt
            }],
            type: FV
          }, {
            conditions: Tm2,
            rules: [{
              conditions: [Om2],
              rules: [{
                rules: [{
                  endpoint: {
                    url: "https://bedrock-runtime.{Region}.{PartitionResult#dualStackDnsSuffix}",
                    properties: oL,
                    headers: oL
                  },
                  type: H31
                }],
                type: FV
              }],
              type: FV
            }, {
              error: "DualStack is enabled but this partition does not support DualStack",
              type: wt
            }],
            type: FV
          }, {
            rules: [{
              endpoint: {
                url: "https://bedrock-runtime.{Region}.{PartitionResult#dnsSuffix}",
                properties: oL,
                headers: oL
              },
              type: H31
            }],
            type: FV
          }],
          type: FV
        }],
        type: FV
      }, {
        error: "Invalid Configuration: Missing Region",
        type: wt
      }],
      type: FV
    }]
  };
  km2.ruleSet = SJ6;
}