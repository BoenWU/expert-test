window.__KDESIGN_PROTOTYPE_DATA__ = {
  "schemaVersion": 1,
  "appName": "假勤管理",
  "billTitle": "请假审批单",
  "objectType": "bill",
  "referenceProfile": "xinghan-workspace",
  "billNumber": "QJ-20261223-001",
  "openColumn": "billNo",
  "sideNav": [
    {
      "bosIcon": "jiaqi2",
      "label": "请假审批单",
      "active": true
    }
  ],
  "listLayout": "base",
  "listColumns": [
    {
      "name": "单据编号",
      "code": "billNo",
      "width": 170
    },
    {
      "name": "请假人",
      "code": "applicant",
      "width": 100
    },
    {
      "name": "部门",
      "code": "dept",
      "width": 140
    },
    {
      "name": "请假类型",
      "code": "leaveType",
      "width": 100
    },
    {
      "name": "开始日期",
      "code": "startDate",
      "width": 110
    },
    {
      "name": "结束日期",
      "code": "endDate",
      "width": 110
    },
    {
      "name": "请假时长（天）",
      "code": "leaveDays",
      "width": 120,
      "align": "right"
    },
    {
      "name": "请假事由",
      "code": "reason",
      "width": 200
    },
    {
      "name": "单据状态",
      "code": "status",
      "width": 100
    }
  ],
  "listData": [
    {
      "billNo": "QJ-20261223-001",
      "applicant": "张敏",
      "dept": "产品研发部",
      "leaveType": "年假",
      "startDate": "2026-12-24",
      "endDate": "2026-12-26",
      "leaveDays": "3",
      "reason": "返乡探亲",
      "status": "已提交",
      "attachments": [
        {
          "name": "探亲行程说明.pdf",
          "size": 238000,
          "date": "2026-12-23",
          "remark": "往返行程单"
        }
      ]
    },
    {
      "billNo": "QJ-20261222-002",
      "applicant": "李伟",
      "dept": "产品研发部",
      "leaveType": "病假",
      "startDate": "2026-12-22",
      "endDate": "2026-12-22",
      "leaveDays": "0.5",
      "reason": "上午就医复查",
      "status": "已审核",
      "attachments": [
        {
          "name": "门诊挂号单.png",
          "size": 86000,
          "date": "2026-12-22",
          "remark": ""
        }
      ]
    },
    {
      "billNo": "QJ-20261222-003",
      "applicant": "王芳",
      "dept": "财务部",
      "leaveType": "事假",
      "startDate": "2026-12-28",
      "endDate": "2026-12-28",
      "leaveDays": "1",
      "reason": "办理个人证件",
      "status": "暂存",
      "attachments": []
    },
    {
      "billNo": "QJ-20261221-004",
      "applicant": "赵磊",
      "dept": "人力资源部",
      "leaveType": "调休",
      "startDate": "2026-12-29",
      "endDate": "2026-12-31",
      "leaveDays": "3",
      "reason": "加班调休",
      "status": "已审核"
    }
  ],
  "searchFields": [
    {
      "label": "单据编号",
      "key": "billNo",
      "type": "input"
    },
    {
      "label": "请假类型",
      "key": "leaveType",
      "type": "select",
      "options": [
        "年假",
        "事假",
        "病假",
        "调休",
        "婚假",
        "产假",
        "陪产假",
        "丧假",
        "其他"
      ]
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
      "label": "开始日期",
      "key": "startDate",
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
      "已提交",
      "已审核"
    ],
    "newStatus": "暂存"
  },
  "attachmentEditing": true,
  "workflow": {
    "statusKey": "status",
    "actorKey": "applicant",
    "actions": [
      {
        "id": "save",
        "label": "保存",
        "from": [
          "新增",
          "暂存"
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
      }
    ]
  },
  "lookups": {
    "users": [
      {
        "id": "U001",
        "code": "EMP001",
        "name": "张敏",
        "dept": "产品研发部"
      },
      {
        "id": "U002",
        "code": "EMP002",
        "name": "李伟",
        "dept": "产品研发部"
      },
      {
        "id": "U003",
        "code": "EMP003",
        "name": "王芳",
        "dept": "财务部"
      },
      {
        "id": "U004",
        "code": "EMP004",
        "name": "赵磊",
        "dept": "人力资源部"
      }
    ],
    "depts": [
      {
        "id": "D001",
        "code": "0401",
        "name": "产品研发部"
      },
      {
        "id": "D002",
        "code": "0402",
        "name": "财务部"
      },
      {
        "id": "D003",
        "code": "0403",
        "name": "人力资源部"
      }
    ]
  },
  "lookupLabels": {
    "code": "编码"
  },
  "headFields": [],
  "detailGroups": [
    {
      "title": "基本信息",
      "fields": [
        {
          "label": "单据编号",
          "key": "billNo",
          "type": "input",
          "readonly": true,
          "value": "QJ-20261223-001"
        },
        {
          "label": "请假人",
          "key": "applicant",
          "type": "lookup",
          "source": "users",
          "idKey": "applicantId",
          "readonly": true,
          "value": "张敏",
          "required": true
        },
        {
          "label": "部门",
          "key": "dept",
          "type": "lookup",
          "source": "depts",
          "idKey": "deptId",
          "readonly": true,
          "value": "产品研发部",
          "required": true
        },
        {
          "label": "请假类型",
          "key": "leaveType",
          "type": "select",
          "options": [
            "年假",
            "事假",
            "病假",
            "调休",
            "婚假",
            "产假",
            "陪产假",
            "丧假",
            "其他"
          ],
          "required": true,
          "value": "年假"
        },
        {
          "label": "开始日期",
          "key": "startDate",
          "type": "date",
          "required": true,
          "maxField": "endDate",
          "value": "2026-12-24"
        },
        {
          "label": "结束日期",
          "key": "endDate",
          "type": "date",
          "required": true,
          "minField": "startDate",
          "value": "2026-12-26"
        },
        {
          "label": "请假时长（天）",
          "key": "leaveDays",
          "type": "number",
          "required": true,
          "scale": 1,
          "min": 0.5,
          "value": "3"
        },
        {
          "label": "单据状态",
          "key": "status",
          "type": "input",
          "readonly": true,
          "value": "已提交"
        },
        {
          "label": "请假事由",
          "key": "reason",
          "type": "textarea",
          "required": true,
          "span": 3,
          "value": "返乡探亲"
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
      "action": "submit"
    },
    {
      "label": "审核",
      "action": "audit"
    },
    {
      "label": "退出",
      "action": "back"
    }
  ],
  "entryColumns": [],
  "entryData": [],
  "finFields": [],
  "attachments": [],
  "customPages": []
}
