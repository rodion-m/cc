tE2 => {
  Object.defineProperty(tE2, "__esModule", {
    value: true
  });
  tE2.ruleSet = undefined;
  var aE2 = "required";
  var KU = "fn";
  var HU = "argv";
  var Bo = "ref";
  var hE2 = true;
  var gE2 = "isSet";
  var Q81 = "booleanEquals";
  var er = "error";
  var Ao = "endpoint";
  var aT = "tree";
  var nG0 = "PartitionResult";
  var aG0 = "getAttr";
  var uE2 = {
    [aE2]: false,
    type: "String"
  };
  var mE2 = {
    [aE2]: true,
    default: false,
    type: "Boolean"
  };
  var dE2 = {
    [Bo]: "Endpoint"
  };
  var sE2 = {
    [KU]: Q81,
    [HU]: [{
      [Bo]: "UseFIPS"
    }, true]
  };
  var rE2 = {
    [KU]: Q81,
    [HU]: [{
      [Bo]: "UseDualStack"
    }, true]
  };
  var VU = {};
  var cE2 = {
    [KU]: aG0,
    [HU]: [{
      [Bo]: nG0
    }, "supportsFIPS"]
  };
  var oE2 = {
    [Bo]: nG0
  };
  var lE2 = {
    [KU]: Q81,
    [HU]: [true, {
      [KU]: aG0,
      [HU]: [oE2, "supportsDualStack"]
    }]
  };
  var pE2 = [sE2];
  var iE2 = [rE2];
  var nE2 = [{
    [Bo]: "Region"
  }];
  var xc4 = {
    version: "1.0",
    parameters: {
      Region: uE2,
      UseDualStack: mE2,
      UseFIPS: mE2,
      Endpoint: uE2
    },
    rules: [{
      conditions: [{
        [KU]: gE2,
        [HU]: [dE2]
      }],
      rules: [{
        conditions: pE2,
        error: "Invalid Configuration: FIPS and custom endpoint are not supported",
        type: er
      }, {
        conditions: iE2,
        error: "Invalid Configuration: Dualstack and custom endpoint are not supported",
        type: er
      }, {
        endpoint: {
          url: dE2,
          properties: VU,
          headers: VU
        },
        type: Ao
      }],
      type: aT
    }, {
      conditions: [{
        [KU]: gE2,
        [HU]: nE2
      }],
      rules: [{
        conditions: [{
          [KU]: "aws.partition",
          [HU]: nE2,
          assign: nG0
        }],
        rules: [{
          conditions: [sE2, rE2],
          rules: [{
            conditions: [{
              [KU]: Q81,
              [HU]: [hE2, cE2]
            }, lE2],
            rules: [{
              endpoint: {
                url: "https://portal.sso-fips.{Region}.{PartitionResult#dualStackDnsSuffix}",
                properties: VU,
                headers: VU
              },
              type: Ao
            }],
            type: aT
          }, {
            error: "FIPS and DualStack are enabled, but this partition does not support one or both",
            type: er
          }],
          type: aT
        }, {
          conditions: pE2,
          rules: [{
            conditions: [{
              [KU]: Q81,
              [HU]: [cE2, hE2]
            }],
            rules: [{
              conditions: [{
                [KU]: "stringEquals",
                [HU]: [{
                  [KU]: aG0,
                  [HU]: [oE2, "name"]
                }, "aws-us-gov"]
              }],
              endpoint: {
                url: "https://portal.sso.{Region}.amazonaws.com",
                properties: VU,
                headers: VU
              },
              type: Ao
            }, {
              endpoint: {
                url: "https://portal.sso-fips.{Region}.{PartitionResult#dnsSuffix}",
                properties: VU,
                headers: VU
              },
              type: Ao
            }],
            type: aT
          }, {
            error: "FIPS is enabled but this partition does not support FIPS",
            type: er
          }],
          type: aT
        }, {
          conditions: iE2,
          rules: [{
            conditions: [lE2],
            rules: [{
              endpoint: {
                url: "https://portal.sso.{Region}.{PartitionResult#dualStackDnsSuffix}",
                properties: VU,
                headers: VU
              },
              type: Ao
            }],
            type: aT
          }, {
            error: "DualStack is enabled but this partition does not support DualStack",
            type: er
          }],
          type: aT
        }, {
          endpoint: {
            url: "https://portal.sso.{Region}.{PartitionResult#dnsSuffix}",
            properties: VU,
            headers: VU
          },
          type: Ao
        }],
        type: aT
      }],
      type: aT
    }, {
      error: "Invalid Configuration: Missing Region",
      type: er
    }]
  };
  tE2.ruleSet = xc4;
}