CW2 => {
  Object.defineProperty(CW2, "__esModule", {
    value: true
  });
  CW2.ruleSet = undefined;
  var KW2 = "required";
  var GU = "fn";
  var YU = "argv";
  var qr = "ref";
  var QW2 = true;
  var ZW2 = "isSet";
  var y51 = "booleanEquals";
  var $r = "error";
  var wr = "endpoint";
  var bT = "tree";
  var p70 = "PartitionResult";
  var i70 = "getAttr";
  var GW2 = {
    [KW2]: false,
    type: "String"
  };
  var YW2 = {
    [KW2]: true,
    default: false,
    type: "Boolean"
  };
  var IW2 = {
    [qr]: "Endpoint"
  };
  var HW2 = {
    [GU]: y51,
    [YU]: [{
      [qr]: "UseFIPS"
    }, true]
  };
  var zW2 = {
    [GU]: y51,
    [YU]: [{
      [qr]: "UseDualStack"
    }, true]
  };
  var ZU = {};
  var WW2 = {
    [GU]: i70,
    [YU]: [{
      [qr]: p70
    }, "supportsFIPS"]
  };
  var DW2 = {
    [qr]: p70
  };
  var JW2 = {
    [GU]: y51,
    [YU]: [true, {
      [GU]: i70,
      [YU]: [DW2, "supportsDualStack"]
    }]
  };
  var XW2 = [HW2];
  var FW2 = [zW2];
  var VW2 = [{
    [qr]: "Region"
  }];
  var GP4 = {
    version: "1.0",
    parameters: {
      Region: GW2,
      UseDualStack: YW2,
      UseFIPS: YW2,
      Endpoint: GW2
    },
    rules: [{
      conditions: [{
        [GU]: ZW2,
        [YU]: [IW2]
      }],
      rules: [{
        conditions: XW2,
        error: "Invalid Configuration: FIPS and custom endpoint are not supported",
        type: $r
      }, {
        conditions: FW2,
        error: "Invalid Configuration: Dualstack and custom endpoint are not supported",
        type: $r
      }, {
        endpoint: {
          url: IW2,
          properties: ZU,
          headers: ZU
        },
        type: wr
      }],
      type: bT
    }, {
      conditions: [{
        [GU]: ZW2,
        [YU]: VW2
      }],
      rules: [{
        conditions: [{
          [GU]: "aws.partition",
          [YU]: VW2,
          assign: p70
        }],
        rules: [{
          conditions: [HW2, zW2],
          rules: [{
            conditions: [{
              [GU]: y51,
              [YU]: [QW2, WW2]
            }, JW2],
            rules: [{
              endpoint: {
                url: "https://portal.sso-fips.{Region}.{PartitionResult#dualStackDnsSuffix}",
                properties: ZU,
                headers: ZU
              },
              type: wr
            }],
            type: bT
          }, {
            error: "FIPS and DualStack are enabled, but this partition does not support one or both",
            type: $r
          }],
          type: bT
        }, {
          conditions: XW2,
          rules: [{
            conditions: [{
              [GU]: y51,
              [YU]: [WW2, QW2]
            }],
            rules: [{
              conditions: [{
                [GU]: "stringEquals",
                [YU]: [{
                  [GU]: i70,
                  [YU]: [DW2, "name"]
                }, "aws-us-gov"]
              }],
              endpoint: {
                url: "https://portal.sso.{Region}.amazonaws.com",
                properties: ZU,
                headers: ZU
              },
              type: wr
            }, {
              endpoint: {
                url: "https://portal.sso-fips.{Region}.{PartitionResult#dnsSuffix}",
                properties: ZU,
                headers: ZU
              },
              type: wr
            }],
            type: bT
          }, {
            error: "FIPS is enabled but this partition does not support FIPS",
            type: $r
          }],
          type: bT
        }, {
          conditions: FW2,
          rules: [{
            conditions: [JW2],
            rules: [{
              endpoint: {
                url: "https://portal.sso.{Region}.{PartitionResult#dualStackDnsSuffix}",
                properties: ZU,
                headers: ZU
              },
              type: wr
            }],
            type: bT
          }, {
            error: "DualStack is enabled but this partition does not support DualStack",
            type: $r
          }],
          type: bT
        }, {
          endpoint: {
            url: "https://portal.sso.{Region}.{PartitionResult#dnsSuffix}",
            properties: ZU,
            headers: ZU
          },
          type: wr
        }],
        type: bT
      }],
      type: bT
    }, {
      error: "Invalid Configuration: Missing Region",
      type: $r
    }]
  };
  CW2.ruleSet = GP4;
}