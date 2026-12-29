window.__KDESIGN_PROTOTYPE_DATA__ = {
  "schemaVersion": 1,
  "appName": "kdtest_lingee_test_0612",
  "billTitle": "采购入库单",
  "billNumber": "CGRK-20261229-001",
  "referenceProfile": "xinghan-workspace",
  "openColumn": "billno",
  "sideNav": [
    {
      "bosIcon": "caigou",
      "label": "采购入库单",
      "active": true
    }
  ],
  "listLayout": "base",
  "listFilterLabel": "采购入库单",
  "listColumns": [
    {
      "name": "单据编号",
      "code": "billno",
      "width": 190
    },
    {
      "name": "入库日期",
      "code": "indate",
      "width": 120
    },
    {
      "name": "供应商",
      "code": "supplier",
      "width": 220
    },
    {
      "name": "采购组织",
      "code": "org",
      "width": 160
    },
    {
      "name": "收料组织",
      "code": "receiveorg",
      "width": 160
    },
    {
      "name": "结算币别",
      "code": "currency",
      "width": 120
    },
    {
      "name": "入库数量合计",
      "code": "qtyTotal",
      "width": 120,
      "align": "right"
    },
    {
      "name": "金额合计",
      "code": "amountTotal",
      "width": 140,
      "align": "right"
    },
    {
      "name": "单据状态",
      "code": "status",
      "width": 100
    }
  ],
  "listData": [
    {
      "billno": "CGRK-20261229-001",
      "indate": "2026-12-29",
      "supplier": "华东工业技术有限公司",
      "org": "星瀚实业-采购中心",
      "receiveorg": "星瀚实业-华东工厂",
      "currency": "PRE001",
      "qtyTotal": "90.00",
      "amountTotal": "239,500.00",
      "status": "暂存",
      "detail": {
        "warehouse": "上海中心仓",
        "purchaser": "张晓",
        "remark": "本月第二批到货",
        "overrate": "0.00 %"
      },
      "entryData": [
        {
          "seq": 1,
          "purorder": "PO-20261220-011",
          "purorderentryseq": "1",
          "materialno": "MAT-004",
          "materialname": "伺服电机",
          "unit": "台",
          "orderqty": "100.00",
          "invqty": "60.00",
          "remainqty": "40.00",
          "qty": "40.00",
          "price": "3,200.0000",
          "amount": "128,000.00",
          "entrywarehouse": "上海中心仓",
          "entryremark": ""
        },
        {
          "seq": 2,
          "purorder": "PO-20261220-011",
          "purorderentryseq": "2",
          "materialno": "MAT-005",
          "materialname": "减速机",
          "unit": "台",
          "orderqty": "50.00",
          "invqty": "0.00",
          "remainqty": "50.00",
          "qty": "50.00",
          "price": "2,230.0000",
          "amount": "111,500.00",
          "entrywarehouse": "上海中心仓",
          "entryremark": ""
        }
      ],
      "entryTotal": "239,500.00"
    },
    {
      "billno": "CGRK-20261226-003",
      "indate": "2026-12-26",
      "supplier": "华南精密仪器有限公司",
      "org": "星瀚实业-采购中心",
      "receiveorg": "星瀚实业-华南工厂",
      "currency": "PRE001",
      "qtyTotal": "20.00",
      "amountTotal": "36,000.00",
      "status": "已提交",
      "detail": {
        "warehouse": "广州中心仓",
        "purchaser": "李明",
        "remark": "",
        "overrate": "0.00 %"
      },
      "entryData": [
        {
          "seq": 1,
          "purorder": "PO-20261218-007",
          "purorderentryseq": "1",
          "materialno": "MAT-011",
          "materialname": "激光传感器",
          "unit": "个",
          "orderqty": "20.00",
          "invqty": "0.00",
          "remainqty": "20.00",
          "qty": "20.00",
          "price": "1,800.0000",
          "amount": "36,000.00",
          "entrywarehouse": "广州中心仓",
          "entryremark": ""
        }
      ],
      "entryTotal": "36,000.00"
    },
    {
      "billno": "CGRK-20261222-002",
      "indate": "2026-12-22",
      "supplier": "华东工业技术有限公司",
      "org": "星瀚实业-采购中心",
      "receiveorg": "星瀚实业-华东工厂",
      "currency": "PRE001",
      "qtyTotal": "100.00",
      "amountTotal": "120,000.00",
      "status": "已审核",
      "detail": {
        "warehouse": "上海中心仓",
        "purchaser": "张晓",
        "remark": "",
        "overrate": "0.00 %"
      },
      "entryData": [
        {
          "seq": 1,
          "purorder": "PO-20261210-004",
          "purorderentryseq": "3",
          "materialno": "MAT-021",
          "materialname": "工业控制模块",
          "unit": "件",
          "orderqty": "100.00",
          "invqty": "0.00",
          "remainqty": "100.00",
          "qty": "100.00",
          "price": "1,200.0000",
          "amount": "120,000.00",
          "entrywarehouse": "上海中心仓",
          "entryremark": ""
        }
      ],
      "entryTotal": "120,000.00"
    }
  ],
  "searchFields": [
    {
      "label": "单据编号",
      "key": "billno",
      "type": "input"
    },
    {
      "label": "供应商",
      "key": "supplier",
      "type": "input"
    },
    {
      "label": "单据状态",
      "key": "status",
      "type": "select",
      "options": [
        "暂存",
        "已提交",
        "已审核"
      ]
    },
    {
      "label": "入库日期",
      "key": "indate",
      "type": "dateRange"
    }
  ],
  "statusColorMap": {
    "暂存": "expired",
    "已提交": "warning",
    "已审核": "success"
  },
  "editing": {
    "enabled": true,
    "statusKey": "status",
    "readOnlyStatuses": [
      "已审核"
    ],
    "newStatus": "暂存"
  },
  "lookups": {
    "suppliers": [
      {
        "id": "S001",
        "code": "001",
        "name": "华东工业技术有限公司",
        "groupPath": [
          "供应商"
        ]
      },
      {
        "id": "S002",
        "code": "002",
        "name": "华南精密仪器有限公司",
        "groupPath": [
          "供应商"
        ]
      }
    ],
    "warehouses": [
      {
        "id": "W001",
        "code": "SH01",
        "name": "上海中心仓",
        "groupPath": [
          "华东仓"
        ]
      },
      {
        "id": "W002",
        "code": "GZ01",
        "name": "广州中心仓",
        "groupPath": [
          "华南仓"
        ]
      }
    ],
    "materials": [
      {
        "id": "M004",
        "code": "MAT-004",
        "name": "伺服电机",
        "unit": "台",
        "groupPath": [
          "电气件"
        ]
      },
      {
        "id": "M005",
        "code": "MAT-005",
        "name": "减速机",
        "unit": "台",
        "groupPath": [
          "机械件"
        ]
      },
      {
        "id": "M011",
        "code": "MAT-011",
        "name": "激光传感器",
        "unit": "个",
        "groupPath": [
          "电气件"
        ]
      },
      {
        "id": "M021",
        "code": "MAT-021",
        "name": "工业控制模块",
        "unit": "件",
        "groupPath": [
          "电气件"
        ]
      }
    ]
  },
  "lookupLabels": {
    "unit": "单位"
  },
  "headFields": [],
  "detailGroups": [
    {
      "title": "基本信息",
      "fields": [
        {
          "label": "单据编号",
          "key": "billno",
          "value": "CGRK-20261229-001",
          "type": "input",
          "required": true
        },
        {
          "label": "单据状态",
          "key": "status",
          "value": "暂存",
          "type": "select",
          "options": [
            "暂存",
            "已提交",
            "已审核"
          ],
          "readonly": true
        },
        {
          "label": "采购组织",
          "key": "org",
          "value": "星瀚实业-采购中心",
          "type": "input",
          "required": true
        },
        {
          "label": "供应商",
          "key": "supplier",
          "type": "lookup",
          "source": "suppliers",
          "idKey": "supplierId",
          "required": true,
          "span": 2
        },
        {
          "label": "收料组织",
          "key": "receiveorg",
          "value": "星瀚实业-华东工厂",
          "type": "input",
          "required": true
        },
        {
          "label": "仓库",
          "key": "warehouse",
          "type": "lookup",
          "source": "warehouses",
          "idKey": "warehouseId",
          "required": true
        },
        {
          "label": "入库日期",
          "key": "indate",
          "value": "2026-12-29",
          "type": "date",
          "required": true
        },
        {
          "label": "采购员",
          "key": "purchaser",
          "value": "张晓",
          "type": "input"
        },
        {
          "label": "结算币别",
          "key": "currency",
          "value": "PRE001 人民币",
          "type": "input",
          "required": true
        },
        {
          "label": "超收比例",
          "key": "overrate",
          "value": "0.00 %",
          "type": "number",
          "scale": 2,
          "min": 0,
          "max": 100,
          "required": false
        },
        {
          "label": "备注",
          "key": "remark",
          "value": "本月第二批到货",
          "type": "textarea",
          "span": 3
        }
      ]
    }
  ],
  "listToolbar": [
    {
      "label": "新增",
      "type": "primary",
      "icon": "add",
      "action": "detail"
    },
    {
      "label": "刷新"
    },
    {
      "label": "退出"
    }
  ],
  "detailToolbar": [
    {
      "label": "保存",
      "type": "primary",
      "action": "save"
    },
    {
      "label": "提交",
      "action": "submit",
      "split": false
    },
    {
      "label": "审核",
      "action": "audit"
    },
    {
      "label": "反审核",
      "action": "unaudit",
      "split": false
    },
    {
      "label": "退出",
      "action": "back"
    }
  ],
  "workflow": {
    "statusKey": "status",
    "actions": [
      {
        "id": "save",
        "label": "保存",
        "from": [
          "新增",
          "暂存",
          "已提交"
        ],
        "to": "暂存"
      },
      {
        "id": "submit",
        "label": "提交",
        "from": [
          "暂存"
        ],
        "to": "已提交",
        "task": "open"
      },
      {
        "id": "audit",
        "label": "审核",
        "from": [
          "已提交"
        ],
        "to": "已审核",
        "task": "close"
      },
      {
        "id": "unaudit",
        "label": "反审核",
        "from": [
          "已审核"
        ],
        "to": "暂存"
      }
    ]
  },
  "entryColumns": [
    {
      "name": "行号",
      "code": "seq",
      "width": 60,
      "align": "center",
      "readonly": true
    },
    {
      "name": "采购订单号",
      "code": "purorder",
      "width": 170,
      "type": "input",
      "required": true
    },
    {
      "name": "订单行号",
      "code": "purorderentryseq",
      "width": 90,
      "align": "center",
      "type": "input",
      "required": true
    },
    {
      "name": "物料编码",
      "code": "materialno",
      "width": 120,
      "type": "lookup",
      "source": "materials",
      "idKey": "materialId",
      "fill": {
        "materialname": "name",
        "unit": "unit"
      },
      "required": true
    },
    {
      "name": "物料名称",
      "code": "materialname",
      "width": 140,
      "readonly": true
    },
    {
      "name": "单位",
      "code": "unit",
      "width": 70,
      "align": "center",
      "readonly": true
    },
    {
      "name": "订单数量",
      "code": "orderqty",
      "width": 100,
      "align": "right",
      "scale": 2
    },
    {
      "name": "已入库数量",
      "code": "invqty",
      "width": 110,
      "align": "right",
      "scale": 2,
      "readonly": true
    },
    {
      "name": "未入库数量",
      "code": "remainqty",
      "width": 110,
      "align": "right",
      "scale": 2,
      "readonly": true
    },
    {
      "name": "入库数量",
      "code": "qty",
      "width": 100,
      "align": "right",
      "type": "number",
      "scale": 2,
      "required": true,
      "min": 0
    },
    {
      "name": "单价",
      "code": "price",
      "width": 110,
      "align": "right",
      "type": "number",
      "scale": 4,
      "required": true,
      "min": 0
    },
    {
      "name": "金额",
      "code": "amount",
      "width": 120,
      "align": "right",
      "scale": 2,
      "readonly": true
    },
    {
      "name": "仓库",
      "code": "entrywarehouse",
      "width": 130,
      "type": "lookup",
      "source": "warehouses",
      "idKey": "entryWarehouseId",
      "required": true
    },
    {
      "name": "行备注",
      "code": "entryremark",
      "width": 140,
      "type": "input"
    }
  ],
  "entryEditing": {
    "enabled": true,
    "minRows": 1,
    "calculations": [
      {
        "op": "multiply",
        "inputs": [
          "qty",
          "price"
        ],
        "target": "amount",
        "scale": 2
      }
    ],
    "total": {
      "op": "sum",
      "source": "amount",
      "target": "entryTotal",
      "scale": 2
    }
  },
  "entrySectionTitle": "入库明细",
  "entryActions": [
    {
      "label": "增行",
      "action": "add"
    },
    {
      "label": "删行",
      "action": "remove"
    }
  ],
  "entryData": [
    {
      "seq": 1,
      "purorder": "PO-20261220-011",
      "purorderentryseq": "1",
      "materialno": "MAT-004",
      "materialname": "伺服电机",
      "unit": "台",
      "orderqty": "100.00",
      "invqty": "60.00",
      "remainqty": "40.00",
      "qty": "40.00",
      "price": "3,200.0000",
      "amount": "128,000.00",
      "entrywarehouse": "上海中心仓",
      "entryremark": ""
    },
    {
      "seq": 2,
      "purorder": "PO-20261220-011",
      "purorderentryseq": "2",
      "materialno": "MAT-005",
      "materialname": "减速机",
      "unit": "台",
      "orderqty": "50.00",
      "invqty": "0.00",
      "remainqty": "50.00",
      "qty": "50.00",
      "price": "2,230.0000",
      "amount": "111,500.00",
      "entrywarehouse": "上海中心仓",
      "entryremark": ""
    }
  ],
  "entryTotal": "239,500.00",
  "entryTotalLabel": "金额合计",
  "finFields": [
    {
      "label": "入库数量合计",
      "key": "qtyTotal",
      "value": "90.00",
      "type": "number",
      "readonly": true
    },
    {
      "label": "金额合计",
      "key": "amountTotal",
      "value": "239,500.00",
      "type": "number",
      "readonly": true
    },
    {
      "label": "制单人",
      "key": "creator",
      "value": "仓库专员",
      "type": "input",
      "readonly": true
    },
    {
      "label": "创建时间",
      "key": "createtime",
      "value": "2026-12-29 09:30:00",
      "type": "datetime",
      "readonly": true
    }
  ],
  "finSectionTitle": "合计与制单信息",
  "customPages": []
}
