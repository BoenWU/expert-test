# Object discovery evidence

Environment: https://feature.kingdee.com:1026/bos_baseline_a
Read time (UTC): 2026-12-29T05:53:31.011681+00:00
Selected entry: bos_baseline_a

Candidate matches are evidence, not a selected reference or permission to create/modify.

| Command | Selector | Result | Evidence |
| --- | --- | --- | --- |
| getDevInfo |  | read | [response](001-getDevInfo.json) |
| queryForms | 采购入库单 | read | [response](002-queryForms.json) |
| searchBasedata | 采购入库单 | read | [response](003-searchBasedata.json) |
| queryForms | 采购订单 | read | [response](004-queryForms.json) |
| searchBasedata | 采购订单 | read | [response](005-searchBasedata.json) |
| getEntityFields | im_purinbill | unavailable; not absence | [response](006-getEntityFields.json) |
| getEntityFields | im_purinbill_ci | unavailable; not absence | [response](007-getEntityFields.json) |
