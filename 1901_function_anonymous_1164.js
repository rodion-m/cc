n42 => {
  Object.defineProperty(n42, "__esModule", {
    value: true
  });
  n42.ruleSet = undefined;
  var c42 = "required";
  var oC = "fn";
  var tC = "argv";
  var cs = "ref";
  var _42 = true;
  var x42 = "isSet";
  var H51 = "booleanEquals";
  var ms = "error";
  var ds = "endpoint";
  var ET = "tree";
  var A50 = "PartitionResult";
  var B50 = "getAttr";
  var v42 = {
    [c42]: false,
    type: "String"
  };
  var b42 = {
    [c42]: true,
    default: false,
    type: "Boolean"
  };
  var f42 = {
    [cs]: "Endpoint"
  };
  var l42 = {
    [oC]: H51,
    [tC]: [{
      [cs]: "UseFIPS"
    }, true]
  };
  var p42 = {
    [oC]: H51,
    [tC]: [{
      [cs]: "UseDualStack"
    }, true]
  };
  var rC = {};
  var h42 = {
    [oC]: B50,
    [tC]: [{
      [cs]: A50
    }, "supportsFIPS"]
  };
  var i42 = {
    [cs]: A50
  };
  var g42 = {
    [oC]: H51,
    [tC]: [true, {
      [oC]: B50,
      [tC]: [i42, "supportsDualStack"]
    }]
  };
  var u42 = [l42];
  var m42 = [p42];
  var d42 = [{
    [cs]: "Region"
  }];
  var tD4 = {
    version: "1.0",
    parameters: {
      Region: v42,
      UseDualStack: b42,
      UseFIPS: b42,
      Endpoint: v42
    },
    rules: [{
      conditions: [{
        [oC]: x42,
        [tC]: [f42]
      }],
      rules: [{
        conditions: u42,
        error: "Invalid Configuration: FIPS and custom endpoint are not supported",
        type: ms
      }, {
        conditions: m42,
        error: "Invalid Configuration: Dualstack and custom endpoint are not supported",
        type: ms
      }, {
        endpoint: {
          url: f42,
          properties: rC,
          headers: rC
        },
        type: ds
      }],
      type: ET
    }, {
      conditions: [{
        [oC]: x42,
        [tC]: d42
      }],
      rules: [{
        conditions: [{
          [oC]: "aws.partition",
          [tC]: d42,
          assign: A50
        }],
        rules: [{
          conditions: [l42, p42],
          rules: [{
            conditions: [{
              [oC]: H51,
              [tC]: [_42, h42]
            }, g42],
            rules: [{
              endpoint: {
                url: "https://oidc-fips.{Region}.{PartitionResult#dualStackDnsSuffix}",
                properties: rC,
                headers: rC
              },
              type: ds
            }],
            type: ET
          }, {
            error: "FIPS and DualStack are enabled, but this partition does not support one or both",
            type: ms
          }],
          type: ET
        }, {
          conditions: u42,
          rules: [{
            conditions: [{
              [oC]: H51,
              [tC]: [h42, _42]
            }],
            rules: [{
              conditions: [{
                [oC]: "stringEquals",
                [tC]: [{
                  [oC]: B50,
                  [tC]: [i42, "name"]
                }, "aws-us-gov"]
              }],
              endpoint: {
                url: "https://oidc.{Region}.amazonaws.com",
                properties: rC,
                headers: rC
              },
              type: ds
            }, {
              endpoint: {
                url: "https://oidc-fips.{Region}.{PartitionResult#dnsSuffix}",
                properties: rC,
                headers: rC
              },
              type: ds
            }],
            type: ET
          }, {
            error: "FIPS is enabled but this partition does not support FIPS",
            type: ms
          }],
          type: ET
        }, {
          conditions: m42,
          rules: [{
            conditions: [g42],
            rules: [{
              endpoint: {
                url: "https://oidc.{Region}.{PartitionResult#dualStackDnsSuffix}",
                properties: rC,
                headers: rC
              },
              type: ds
            }],
            type: ET
          }, {
            error: "DualStack is enabled but this partition does not support DualStack",
            type: ms
          }],
          type: ET
        }, {
          endpoint: {
            url: "https://oidc.{Region}.{PartitionResult#dnsSuffix}",
            properties: rC,
            headers: rC
          },
          type: ds
        }],
        type: ET
      }],
      type: ET
    }, {
      error: "Invalid Configuration: Missing Region",
      type: ms
    }]
  };
  n42.ruleSet = tD4;
}