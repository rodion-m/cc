DcA => {
  Object.defineProperty(DcA, "__esModule", {
    value: true
  });
  DcA.ruleSet = undefined;
  var VcA = "required";
  var kC = "fn";
  var _C = "argv";
  var za = "ref";
  var BcA = true;
  var QcA = "isSet";
  var _41 = "booleanEquals";
  var Ka = "error";
  var Ha = "endpoint";
  var sR = "tree";
  var FB0 = "PartitionResult";
  var VB0 = "getAttr";
  var ZcA = {
    [VcA]: false,
    type: "String"
  };
  var GcA = {
    [VcA]: true,
    default: false,
    type: "Boolean"
  };
  var YcA = {
    [za]: "Endpoint"
  };
  var KcA = {
    [kC]: _41,
    [_C]: [{
      [za]: "UseFIPS"
    }, true]
  };
  var HcA = {
    [kC]: _41,
    [_C]: [{
      [za]: "UseDualStack"
    }, true]
  };
  var yC = {};
  var IcA = {
    [kC]: VB0,
    [_C]: [{
      [za]: FB0
    }, "supportsFIPS"]
  };
  var zcA = {
    [za]: FB0
  };
  var WcA = {
    [kC]: _41,
    [_C]: [true, {
      [kC]: VB0,
      [_C]: [zcA, "supportsDualStack"]
    }]
  };
  var JcA = [KcA];
  var XcA = [HcA];
  var FcA = [{
    [za]: "Region"
  }];
  var M14 = {
    version: "1.0",
    parameters: {
      Region: ZcA,
      UseDualStack: GcA,
      UseFIPS: GcA,
      Endpoint: ZcA
    },
    rules: [{
      conditions: [{
        [kC]: QcA,
        [_C]: [YcA]
      }],
      rules: [{
        conditions: JcA,
        error: "Invalid Configuration: FIPS and custom endpoint are not supported",
        type: Ka
      }, {
        conditions: XcA,
        error: "Invalid Configuration: Dualstack and custom endpoint are not supported",
        type: Ka
      }, {
        endpoint: {
          url: YcA,
          properties: yC,
          headers: yC
        },
        type: Ha
      }],
      type: sR
    }, {
      conditions: [{
        [kC]: QcA,
        [_C]: FcA
      }],
      rules: [{
        conditions: [{
          [kC]: "aws.partition",
          [_C]: FcA,
          assign: FB0
        }],
        rules: [{
          conditions: [KcA, HcA],
          rules: [{
            conditions: [{
              [kC]: _41,
              [_C]: [BcA, IcA]
            }, WcA],
            rules: [{
              endpoint: {
                url: "https://oidc-fips.{Region}.{PartitionResult#dualStackDnsSuffix}",
                properties: yC,
                headers: yC
              },
              type: Ha
            }],
            type: sR
          }, {
            error: "FIPS and DualStack are enabled, but this partition does not support one or both",
            type: Ka
          }],
          type: sR
        }, {
          conditions: JcA,
          rules: [{
            conditions: [{
              [kC]: _41,
              [_C]: [IcA, BcA]
            }],
            rules: [{
              conditions: [{
                [kC]: "stringEquals",
                [_C]: [{
                  [kC]: VB0,
                  [_C]: [zcA, "name"]
                }, "aws-us-gov"]
              }],
              endpoint: {
                url: "https://oidc.{Region}.amazonaws.com",
                properties: yC,
                headers: yC
              },
              type: Ha
            }, {
              endpoint: {
                url: "https://oidc-fips.{Region}.{PartitionResult#dnsSuffix}",
                properties: yC,
                headers: yC
              },
              type: Ha
            }],
            type: sR
          }, {
            error: "FIPS is enabled but this partition does not support FIPS",
            type: Ka
          }],
          type: sR
        }, {
          conditions: XcA,
          rules: [{
            conditions: [WcA],
            rules: [{
              endpoint: {
                url: "https://oidc.{Region}.{PartitionResult#dualStackDnsSuffix}",
                properties: yC,
                headers: yC
              },
              type: Ha
            }],
            type: sR
          }, {
            error: "DualStack is enabled but this partition does not support DualStack",
            type: Ka
          }],
          type: sR
        }, {
          endpoint: {
            url: "https://oidc.{Region}.{PartitionResult#dnsSuffix}",
            properties: yC,
            headers: yC
          },
          type: Ha
        }],
        type: sR
      }],
      type: sR
    }, {
      error: "Invalid Configuration: Missing Region",
      type: Ka
    }]
  };
  DcA.ruleSet = M14;
}