YK2 => {
  Object.defineProperty(YK2, "__esModule", {
    value: true
  });
  YK2.ruleSet = undefined;
  var BK2 = "required";
  var QF = "fn";
  var ZF = "argv";
  var hr = "ref";
  var pV2 = true;
  var iV2 = "isSet";
  var i51 = "booleanEquals";
  var fr = "error";
  var OL = "endpoint";
  var cT = "tree";
  var GZ0 = "PartitionResult";
  var YZ0 = "getAttr";
  var l51 = "stringEquals";
  var nV2 = {
    [BK2]: false,
    type: "String"
  };
  var aV2 = {
    [BK2]: true,
    default: false,
    type: "Boolean"
  };
  var sV2 = {
    [hr]: "Endpoint"
  };
  var QK2 = {
    [QF]: i51,
    [ZF]: [{
      [hr]: "UseFIPS"
    }, true]
  };
  var ZK2 = {
    [QF]: i51,
    [ZF]: [{
      [hr]: "UseDualStack"
    }, true]
  };
  var WI = {};
  var p51 = {
    [hr]: "Region"
  };
  var rV2 = {
    [QF]: YZ0,
    [ZF]: [{
      [hr]: GZ0
    }, "supportsFIPS"]
  };
  var GK2 = {
    [hr]: GZ0
  };
  var oV2 = {
    [QF]: i51,
    [ZF]: [true, {
      [QF]: YZ0,
      [ZF]: [GK2, "supportsDualStack"]
    }]
  };
  var tV2 = [QK2];
  var eV2 = [ZK2];
  var AK2 = [p51];
  var e_4 = {
    version: "1.0",
    parameters: {
      Region: nV2,
      UseDualStack: aV2,
      UseFIPS: aV2,
      Endpoint: nV2
    },
    rules: [{
      conditions: [{
        [QF]: iV2,
        [ZF]: [sV2]
      }],
      rules: [{
        conditions: tV2,
        error: "Invalid Configuration: FIPS and custom endpoint are not supported",
        type: fr
      }, {
        conditions: eV2,
        error: "Invalid Configuration: Dualstack and custom endpoint are not supported",
        type: fr
      }, {
        endpoint: {
          url: sV2,
          properties: WI,
          headers: WI
        },
        type: OL
      }],
      type: cT
    }, {
      conditions: [{
        [QF]: iV2,
        [ZF]: AK2
      }],
      rules: [{
        conditions: [{
          [QF]: "aws.partition",
          [ZF]: AK2,
          assign: GZ0
        }],
        rules: [{
          conditions: [QK2, ZK2],
          rules: [{
            conditions: [{
              [QF]: i51,
              [ZF]: [pV2, rV2]
            }, oV2],
            rules: [{
              conditions: [{
                [QF]: l51,
                [ZF]: [p51, "us-east-1"]
              }],
              endpoint: {
                url: "https://cognito-identity-fips.us-east-1.amazonaws.com",
                properties: WI,
                headers: WI
              },
              type: OL
            }, {
              conditions: [{
                [QF]: l51,
                [ZF]: [p51, "us-east-2"]
              }],
              endpoint: {
                url: "https://cognito-identity-fips.us-east-2.amazonaws.com",
                properties: WI,
                headers: WI
              },
              type: OL
            }, {
              conditions: [{
                [QF]: l51,
                [ZF]: [p51, "us-west-1"]
              }],
              endpoint: {
                url: "https://cognito-identity-fips.us-west-1.amazonaws.com",
                properties: WI,
                headers: WI
              },
              type: OL
            }, {
              conditions: [{
                [QF]: l51,
                [ZF]: [p51, "us-west-2"]
              }],
              endpoint: {
                url: "https://cognito-identity-fips.us-west-2.amazonaws.com",
                properties: WI,
                headers: WI
              },
              type: OL
            }, {
              endpoint: {
                url: "https://cognito-identity-fips.{Region}.{PartitionResult#dualStackDnsSuffix}",
                properties: WI,
                headers: WI
              },
              type: OL
            }],
            type: cT
          }, {
            error: "FIPS and DualStack are enabled, but this partition does not support one or both",
            type: fr
          }],
          type: cT
        }, {
          conditions: tV2,
          rules: [{
            conditions: [{
              [QF]: i51,
              [ZF]: [rV2, pV2]
            }],
            rules: [{
              endpoint: {
                url: "https://cognito-identity-fips.{Region}.{PartitionResult#dnsSuffix}",
                properties: WI,
                headers: WI
              },
              type: OL
            }],
            type: cT
          }, {
            error: "FIPS is enabled but this partition does not support FIPS",
            type: fr
          }],
          type: cT
        }, {
          conditions: eV2,
          rules: [{
            conditions: [oV2],
            rules: [{
              conditions: [{
                [QF]: l51,
                [ZF]: ["aws", {
                  [QF]: YZ0,
                  [ZF]: [GK2, "name"]
                }]
              }],
              endpoint: {
                url: "https://cognito-identity.{Region}.amazonaws.com",
                properties: WI,
                headers: WI
              },
              type: OL
            }, {
              endpoint: {
                url: "https://cognito-identity.{Region}.{PartitionResult#dualStackDnsSuffix}",
                properties: WI,
                headers: WI
              },
              type: OL
            }],
            type: cT
          }, {
            error: "DualStack is enabled but this partition does not support DualStack",
            type: fr
          }],
          type: cT
        }, {
          endpoint: {
            url: "https://cognito-identity.{Region}.{PartitionResult#dnsSuffix}",
            properties: WI,
            headers: WI
          },
          type: OL
        }],
        type: cT
      }],
      type: cT
    }, {
      error: "Invalid Configuration: Missing Region",
      type: fr
    }]
  };
  YK2.ruleSet = e_4;
}