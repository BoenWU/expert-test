# Object discovery evidence

Environment: https://feature.kingdee.com:1026/bos_baseline_a
Read time (UTC): 2026-12-29T06:00:43.494590+00:00
Selected entry: bos_baseline_a

Candidate matches are evidence, not a selected reference or permission to create/modify.

| Command | Selector | Result | Evidence |
| --- | --- | --- | --- |
| getDevInfo |  | read | [response](001-getDevInfo.json) |
| queryFormsByApp | kdtest_lingee_test_0612 | read | [response](002-queryFormsByApp.json) |
| listUnits | kdtest_lingee_test_0612 | unavailable; not absence | [response](003-listUnits.json) |
| getEntityFields | im_purinbill | unavailable; not absence | [response](004-getEntityFields.json) |
