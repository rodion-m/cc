dRA => {
  Object.defineProperty(dRA, "__esModule", {
    value: true
  });
  dRA.ruleSet = undefined;
  var hRA = "required";
  var LC = "fn";
  var MC = "argv";
  var Rn = "ref";
  var PRA = true;
  var SRA = "isSet";
  var a91 = "booleanEquals";
  var Mn = "error";
  var On = "endpoint";
  var mR = "tree";
  var P10 = "PartitionResult";
  var S10 = "getAttr";
  var jRA = {
    [hRA]: false,
    type: "String"
  };
  var yRA = {
    [hRA]: true,
    default: false,
    type: "Boolean"
  };
  var kRA = {
    [Rn]: "Endpoint"
  };
  var gRA = {
    [LC]: a91,
    [MC]: [{
      [Rn]: "UseFIPS"
    }, true]
  };
  var uRA = {
    [LC]: a91,
    [MC]: [{
      [Rn]: "UseDualStack"
    }, true]
  };
  var NC = {};
  var _RA = {
    [LC]: S10,
    [MC]: [{
      [Rn]: P10
    }, "supportsFIPS"]
  };
  var mRA = {
    [Rn]: P10
  };
  var xRA = {
    [LC]: a91,
    [MC]: [true, {
      [LC]: S10,
      [MC]: [mRA, "supportsDualStack"]
    }]
  };
  var vRA = [gRA];
  var bRA = [uRA];
  var fRA = [{
    [Rn]: "Region"
  }];
  var fj9 = {
    version: "1.0",
    parameters: {
      Region: jRA,
      UseDualStack: yRA,
      UseFIPS: yRA,
      Endpoint: jRA
    },
    rules: [{
      conditions: [{
        [LC]: SRA,
        [MC]: [kRA]
      }],
      rules: [{
        conditions: vRA,
        error: "Invalid Configuration: FIPS and custom endpoint are not supported",
        type: Mn
      }, {
        conditions: bRA,
        error: "Invalid Configuration: Dualstack and custom endpoint are not supported",
        type: Mn
      }, {
        endpoint: {
          url: kRA,
          properties: NC,
          headers: NC
        },
        type: On
      }],
      type: mR
    }, {
      conditions: [{
        [LC]: SRA,
        [MC]: fRA
      }],
      rules: [{
        conditions: [{
          [LC]: "aws.partition",
          [MC]: fRA,
          assign: P10
        }],
        rules: [{
          conditions: [gRA, uRA],
          rules: [{
            conditions: [{
              [LC]: a91,
              [MC]: [PRA, _RA]
            }, xRA],
            rules: [{
              endpoint: {
                url: "https://oidc-fips.{Region}.{PartitionResult#dualStackDnsSuffix}",
                properties: NC,
                headers: NC
              },
              type: On
            }],
            type: mR
          }, {
            error: "FIPS and DualStack are enabled, but this partition does not support one or both",
            type: Mn
          }],
          type: mR
        }, {
          conditions: vRA,
          rules: [{
            conditions: [{
              [LC]: a91,
              [MC]: [_RA, PRA]
            }],
            rules: [{
              conditions: [{
                [LC]: "stringEquals",
                [MC]: [{
                  [LC]: S10,
                  [MC]: [mRA, "name"]
                }, "aws-us-gov"]
              }],
              endpoint: {
                url: "https://oidc.{Region}.amazonaws.com",
                properties: NC,
                headers: NC
              },
              type: On
            }, {
              endpoint: {
                url: "https://oidc-fips.{Region}.{PartitionResult#dnsSuffix}",
                properties: NC,
                headers: NC
              },
              type: On
            }],
            type: mR
          }, {
            error: "FIPS is enabled but this partition does not support FIPS",
            type: Mn
          }],
          type: mR
        }, {
          conditions: bRA,
          rules: [{
            conditions: [xRA],
            rules: [{
              endpoint: {
                url: "https://oidc.{Region}.{PartitionResult#dualStackDnsSuffix}",
                properties: NC,
                headers: NC
              },
              type: On
            }],
            type: mR
          }, {
            error: "DualStack is enabled but this partition does not support DualStack",
            type: Mn
          }],
          type: mR
        }, {
          endpoint: {
            url: "https://oidc.{Region}.{PartitionResult#dnsSuffix}",
            properties: NC,
            headers: NC
          },
          type: On
        }],
        type: mR
      }],
      type: mR
    }, {
      error: "Invalid Configuration: Missing Region",
      type: Mn
    }]
  };
  dRA.ruleSet = fj9;
}