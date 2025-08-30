Iw2 => {
  Object.defineProperty(Iw2, "__esModule", {
    value: true
  });
  Iw2.ruleSet = undefined;
  var Qw2 = "required";
  var DU = "fn";
  var CU = "argv";
  var Yo = "ref";
  var i$2 = true;
  var n$2 = "isSet";
  var Y81 = "booleanEquals";
  var Zo = "error";
  var Go = "endpoint";
  var rT = "tree";
  var AY0 = "PartitionResult";
  var BY0 = "getAttr";
  var a$2 = {
    [Qw2]: false,
    type: "String"
  };
  var s$2 = {
    [Qw2]: true,
    default: false,
    type: "Boolean"
  };
  var r$2 = {
    [Yo]: "Endpoint"
  };
  var Zw2 = {
    [DU]: Y81,
    [CU]: [{
      [Yo]: "UseFIPS"
    }, true]
  };
  var Gw2 = {
    [DU]: Y81,
    [CU]: [{
      [Yo]: "UseDualStack"
    }, true]
  };
  var zU = {};
  var o$2 = {
    [DU]: BY0,
    [CU]: [{
      [Yo]: AY0
    }, "supportsFIPS"]
  };
  var Yw2 = {
    [Yo]: AY0
  };
  var t$2 = {
    [DU]: Y81,
    [CU]: [true, {
      [DU]: BY0,
      [CU]: [Yw2, "supportsDualStack"]
    }]
  };
  var e$2 = [Zw2];
  var Aw2 = [Gw2];
  var Bw2 = [{
    [Yo]: "Region"
  }];
  var cl4 = {
    version: "1.0",
    parameters: {
      Region: a$2,
      UseDualStack: s$2,
      UseFIPS: s$2,
      Endpoint: a$2
    },
    rules: [{
      conditions: [{
        [DU]: n$2,
        [CU]: [r$2]
      }],
      rules: [{
        conditions: e$2,
        error: "Invalid Configuration: FIPS and custom endpoint are not supported",
        type: Zo
      }, {
        conditions: Aw2,
        error: "Invalid Configuration: Dualstack and custom endpoint are not supported",
        type: Zo
      }, {
        endpoint: {
          url: r$2,
          properties: zU,
          headers: zU
        },
        type: Go
      }],
      type: rT
    }, {
      conditions: [{
        [DU]: n$2,
        [CU]: Bw2
      }],
      rules: [{
        conditions: [{
          [DU]: "aws.partition",
          [CU]: Bw2,
          assign: AY0
        }],
        rules: [{
          conditions: [Zw2, Gw2],
          rules: [{
            conditions: [{
              [DU]: Y81,
              [CU]: [i$2, o$2]
            }, t$2],
            rules: [{
              endpoint: {
                url: "https://oidc-fips.{Region}.{PartitionResult#dualStackDnsSuffix}",
                properties: zU,
                headers: zU
              },
              type: Go
            }],
            type: rT
          }, {
            error: "FIPS and DualStack are enabled, but this partition does not support one or both",
            type: Zo
          }],
          type: rT
        }, {
          conditions: e$2,
          rules: [{
            conditions: [{
              [DU]: Y81,
              [CU]: [o$2, i$2]
            }],
            rules: [{
              conditions: [{
                [DU]: "stringEquals",
                [CU]: [{
                  [DU]: BY0,
                  [CU]: [Yw2, "name"]
                }, "aws-us-gov"]
              }],
              endpoint: {
                url: "https://oidc.{Region}.amazonaws.com",
                properties: zU,
                headers: zU
              },
              type: Go
            }, {
              endpoint: {
                url: "https://oidc-fips.{Region}.{PartitionResult#dnsSuffix}",
                properties: zU,
                headers: zU
              },
              type: Go
            }],
            type: rT
          }, {
            error: "FIPS is enabled but this partition does not support FIPS",
            type: Zo
          }],
          type: rT
        }, {
          conditions: Aw2,
          rules: [{
            conditions: [t$2],
            rules: [{
              endpoint: {
                url: "https://oidc.{Region}.{PartitionResult#dualStackDnsSuffix}",
                properties: zU,
                headers: zU
              },
              type: Go
            }],
            type: rT
          }, {
            error: "DualStack is enabled but this partition does not support DualStack",
            type: Zo
          }],
          type: rT
        }, {
          endpoint: {
            url: "https://oidc.{Region}.{PartitionResult#dnsSuffix}",
            properties: zU,
            headers: zU
          },
          type: Go
        }],
        type: rT
      }],
      type: rT
    }, {
      error: "Invalid Configuration: Missing Region",
      type: Zo
    }]
  };
  Iw2.ruleSet = cl4;
}