# Object discovery evidence

Environment: https://feature.kingdee.com:1026/bos_baseline_a
Read time (UTC): 2026-12-29T06:28:55.151084+00:00
Selected entry: bos_baseline_a

Candidate matches are evidence, not a selected reference or permission to create/modify.

| Command | Selector | Result | Evidence |
| --- | --- | --- | --- |
| getDevInfo |  | read | [response](001-getDevInfo.json) |
| queryForms | 采购组织 | read | [response](002-queryForms.json) |
| searchBasedata | 采购组织 | read | [response](003-searchBasedata.json) |
| queryForms | 组织 | read | [response](004-queryForms.json) |
| searchBasedata | 组织 | read | [response](005-searchBasedata.json) |
| getFormSchema | bos_org | read | [response](006-getFormSchema.json) |
| getFormSchema | bos_user | read | [response](007-getFormSchema.json) |
| getFormSchema | bd_materialpurchaseinfo | read | [response](008-getFormSchema.json) |
