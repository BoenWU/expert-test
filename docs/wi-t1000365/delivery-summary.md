# kdtest_lingee_test_0612 — 开发摘要

## 已完成

在应用 kdtest_lingee_test_0612 下新建“采购入库”功能分组与“采购入库单”单据，包含表头业务字段与入库明细 13 个业务列；配置了入库日期默认当天、金额=入库数量×单价、数量合计与金额合计汇总；列表保留 9 列并支持单据编号模糊搜索与供应商、入库日期区间、单据状态查询，默认按入库日期倒序；提交时校验表头必填字段并给出指定提示，审核、删除、反审核按单据状态拦截并给出指定提示；移除了平台自带的撤销操作并新增独立的反审核工具栏按钮。

需求范围见[需求文档](采购入库单-PRD.md)。

## 尚未完成

- &#124; 1 &#124; org &#124; 采购组织 &#124; OrgField（bos_org） &#124; 提交必填 &#124; — &#124; 已审核且启用的组织（D17） &#124; 决定可引用的供应商与订单范围；必填为专家建议 &#124;：Business decision remains unresolved
- &#124; 2 &#124; supplier &#124; 供应商 &#124; BasedataField（bd_supplier） &#124; 提交必填 &#124; — &#124; 已审核且启用的供应商（D17） &#124; 选单后分录仅可选该供应商的订单（D8） &#124;：Business decision remains unresolved
- &#124; 3 &#124; receiveorg &#124; 收料组织 &#124; OrgField（bos_org） &#124; 提交必填 &#124; — &#124; 已审核且启用的组织（D17） &#124; 货物的接收组织 &#124;：Business decision remains unresolved
- &#124; 4 &#124; warehouse &#124; 仓库 &#124; BasedataField（bd_warehouse） &#124; 提交必填 &#124; — &#124; 已审核且启用的仓库（D17） &#124; 分录默认仓库，可在行上改（D17） &#124;：Business decision remains unresolved
- &#124; 7 &#124; currency &#124; 结算币别 &#124; CurrencyField（bd_currency） &#124; 提交必填 &#124; — &#124; 已启用的币种（D17） &#124; 分录单价与金额的币别 &#124;：Business decision remains unresolved
- &#124; 8 &#124; overrate &#124; 超收比例 &#124; DecimalField &#124; 否 &#124; 0（D9） &#124; 0 – 100，单位 %，精度 2 位 &#124; 为空按 0 处理；超收控制的参数（D9、R6） &#124;：Business decision remains unresolved
- &#124; 1 &#124; purorder &#124; 采购订单 &#124; RefBillField（pm_purorderbill） &#124; 提交必填 &#124; — &#124; 已审核、未关闭、未作废的采购订单（D8） &#124; 选单后带出物料与数量；必填为专家建议 &#124;：Business decision remains unresolved
- &#124; 2 &#124; purorderentryseq &#124; 订单行号 &#124; BigIntField &#124; 提交必填 &#124; — &#124; 与采购订单同时确定；行未关闭、未终止、未入库数量 &gt; 0（D8） &#124; 对应 pm_purorderbill.billentry 的行号 &#124;：Business decision remains unresolved
- &#124; 6 &#124; entrywarehouse &#124; 仓库 &#124; BasedataField（bd_warehouse） &#124; 提交必填 &#124; 取表头仓库（D17） &#124; 已审核且启用（D17） &#124; 允许与表头不同；字段标识区别于表头 warehouse &#124;：Business decision remains unresolved
- &#124; 9 &#124; remainqty &#124; 未入库数量 &#124; QtyField &#124; — &#124; 订单数量 − 已入库数量 &#124; ≥ 0 &#124; 只读；仅用于显示，提交时按实时已入库数量重新校验（D9、R6） &#124;：Business decision remains unresolved
- &#124; 10 &#124; qty &#124; 入库数量 &#124; QtyField &#124; 提交必填 &#124; — &#124; &gt; 0（R5）；同单同订单行合计 ≤ 实时未入库数量 ×（1 + 超收比例）（R6） &#124; 可修改；精度 2 位（D17） &#124;：Business decision remains unresolved
- &#124; 11 &#124; price &#124; 单价 &#124; PriceField &#124; 提交必填 &#124; — &#124; ≥ 0，精度 4 位（D17） &#124; 币别取表头结算币别 &#124;：Business decision remains unresolved
- &#124; 12 &#124; amount &#124; 金额 &#124; AmountField &#124; — &#124; 数量 × 单价 &#124; ≥ 0，精度 2 位（D17） &#124; 只读，逐行四舍五入（R3） &#124;：Business decision remains unresolved
- &#124; 排序 &#124; 入库日期 &#124; 倒序 &#124; 默认排序（D11） &#124;：Business decision remains unresolved
- &#124; R1 &#124; 校验 &#124; 保存或提交时，单据编号为空，或应用内已存在同编号单据 &#124; 阻止保存/提交，提示「单据编号不能为空」或「单据编号已存在」 &#124; 整单 &#124;：单据编号为空由平台保存必填校验承载；保存时编号唯一性及“单据编号已存在”提示需要 Java 扩展，尚未实现
- &#124; R5 &#124; 校验 &#124; 提交时，除空白行外没有任何有效分录行 &#124; 阻止提交，提示「入库明细不能为空」 &#124; 分录 &#124;：提交时至少一条有效分录、空白行忽略需要 Java 校验插件，尚未实现
- &#124; R6 &#124; 校验 &#124; 提交时，采购订单行启用「控制收货数量」，且同一订单行在本单的入库数量合计 &gt;（订单数量 − 提交时点订单行实时已入库数量）×（1 + 表头超收比例 / 100） &#124; 阻止提交，提示「入库数量超过订单未入库数量」 &#124; 分录行（按订单行汇总） &#124;：按订单未入库数量与超收比例控制超收需要 Java 校验插件，尚未实现
- &#124; R7 &#124; 回写 &#124; 审核通过 &#124; 采购订单对应行的已入库数量 += 本行入库数量（同订单行多行逐行累加） &#124; pm_purorderbill.billentry.invqty &#124;：审核通过后回写采购订单行已入库数量需要 Java 操作插件，尚未实现
- &#124; R8 &#124; 回写 &#124; 反审核 &#124; 采购订单对应行的已入库数量 −= 本行入库数量 &#124; pm_purorderbill.billentry.invqty &#124;：反审核时冲回采购订单行已入库数量需要 Java 操作插件，尚未实现
- &#124; R9 &#124; 联动 &#124; 选择采购订单行 &#124; 带出物料（经物料采购信息取主物料）、物料名称、计量单位、订单数量、已入库数量，计算未入库数量；仓库 entrywarehouse 取表头 warehouse &#124; 入库明细行 &#124;：选择采购订单行后带出物料、单位、数量等需要 Java 插件，尚未实现
- &#124; R10 &#124; 联动 &#124; 表头供应商变化 &#124; 清空分录中采购订单的供应商与新供应商不一致的行的以下字段：采购订单、订单行号、物料编码、物料名称、计量单位、订单数量、已入库数量、未入库数量、入库数量、单价、金额；仓库（entrywarehouse）、行备注保留 &#124; 入库明细行 &#124;：表头供应商变化清空分录需要 Java 插件，尚未实现
- &#124; R11 &#124; 控制 &#124; 单据状态为「已审核」 &#124; 表头与分录全部只读，工具栏仅保留反审核、退出 &#124; 整单 &#124;：已审核只读由平台锁定承载；按状态仅保留反审核、退出的工具栏显隐规则尚未配置
- &#124; R13 &#124; 校验 &#124; 提交时，有效行（已录入任一字段的行）的采购订单、订单行号、物料编码、计量单位、仓库、入库数量、单价任一为空，或入库数量 ≤ 0 &#124; 阻止提交，提示「第 &lt;行号&gt; 行：&lt;字段名称&gt;不能为空」或「第 &lt;行号&gt; 行：入库数量必须大于 0」 &#124; 分录行 &#124;：分录行逐行必填与数量大于 0 校验需要 Java 校验插件，尚未实现
- &#124; R14 &#124; 校验 &#124; 审核时，采购订单行已关闭、已终止，或（订单行已入库数量 + 本单同订单行入库数量合计）超出订单数量 ×（1 + 超收比例）导致无法累加 &#124; 阻止审核，提示「采购订单 &lt;订单号&gt; 第 &lt;行号&gt; 行已关闭/已终止，无法审核」或「采购订单 &lt;行号&gt; 行已入库数量超出订单数量，无法审核」 &#124; 整单 &#124;：审核时校验采购订单行关闭/终止需要 Java 操作插件，尚未实现
- &#124; R15 &#124; 控制 &#124; 单据状态为「已提交」 &#124; 表头与分录只读，工具栏仅保留审核、反审核、退出；不可删除 &#124; 整单 &#124;：已提交只读由平台锁定承载；按状态仅保留审核、反审核、退出的工具栏显隐规则尚未配置
- &#124; R16 &#124; 联动 &#124; 新增空白分录行 &#124; 仓库（entrywarehouse）默认取表头 warehouse，其余字段为空 &#124; 入库明细行 &#124;：新增空白分录行默认取表头仓库需要 Java 插件，尚未实现
- 来源: 澄清<br>问题 / 意见: 目标应用<br>答复 / 处置: 用户确认：kdtest_lingee_test_0612<br>影响项: 文档头、3.0：Business decision remains unresolved
- 来源: 澄清<br>问题 / 意见: 标准单据处理方式<br>答复 / 处置: 用户确认：新建独立采购入库单，不改动 im_purinbill<br>影响项: 1.2、3.1.1：Business decision remains unresolved
- 来源: 澄清<br>问题 / 意见: 业务口径来源<br>答复 / 处置: 用户确认：由产品经理按标准采购入库单给出专家建议<br>影响项: D3 至 D11、D13 至 D17：Business decision remains unresolved
- 来源: 只读发现<br>问题 / 意见: 开发平台权限<br>答复 / 处置: 当前账号无开发平台权限，无法读取功能分组清单与 im_purinbill 模板字段；D3 至 D11 依据标准采购入库单业务口径给出，未读取模板字段<br>影响项: 3.1.2、第 4 段：Business decision remains unresolved
- 来源: 只读发现<br>问题 / 意见: 应用名称<br>答复 / 处置: kdtest_lingee_test_0612 的应用名称为空，文档头与原型统一使用编码<br>影响项: 文档头、D14：Business decision remains unresolved
- 来源: 只读发现<br>问题 / 意见: 采购订单物料引用<br>答复 / 处置: 订单行 material 引用 bd_materialpurchaseinfo 而非 bd_material，已补入对象清单与 R9 取数路径<br>影响项: 3.0、3.10、R9：Business decision remains unresolved
- 来源: 待用户确认<br>问题 / 意见: 专家建议口径<br>答复 / 处置: D3 至 D11、D13 至 D17 为专家建议，尚未经用户逐条确认；建议在开发前由用户确认或直接采纳<br>影响项: 第 4 段全部 AC：Business decision remains unresolved
- 编号: D1<br>事项: 设计原型<br>口径: 需要（用户确认）；星瀚单据风格（用户确认）；路线 A（标准列表 + 标准详情 + 表头分组 + 单分录）为专家建议<br>来源: 用户确认 + 专家建议<br>影响的验收项: AC-14<br>若推翻的影响: 不出原型，布局仅由字段表与线框表达；路线变化需重建原型：No implementation evidence supplied
- 编号: D12<br>事项: 功能分组<br>口径: 新建功能分组「采购入库」，单据菜单归入该分组<br>来源: 用户确认<br>影响的验收项: AC-01<br>若推翻的影响: 分组变化影响 AC-01 的菜单路径预期：No implementation evidence supplied

## 实现说明

- 为满足平台数量字段必须与计量单位配对的约束，表头新增隐藏的“数量单位”辅助字段，不在界面显示。
- 跨单据业务规则（单据编号保存唯一性、分录逐行必填、超收控制、审核/反审核回写采购订单已入库数量、选单带出、供应商变更清空分录、空白行忽略）需要平台 Java 扩展实现，本次尚未编写，对应规则条目已登记为待实现。
- 部分需求条目依赖尚未经用户确认的专家建议口径（如字段精度、必填范围、超收比例、列表排序等），未在本阶段声明完成。
- 以上为配置写入与核验结果，尚未执行运行时浏览器业务验收。

## 访问入口

| 页面 | 表单预览 URL | 列表预览 URL |
| --- | --- | --- |
| 采购入库单 | [https://feature.kingdee.com:1026/bos_baseline_a/?formId=kdtest_purchas_inbound&amp;aiv=922dafe2](<https://feature.kingdee.com:1026/bos_baseline_a/?formId=kdtest_purchas_inbound&aiv=922dafe2>) | [https://feature.kingdee.com:1026/bos_baseline_a/?formId=bos_list&amp;type=list&amp;billFormId=kdtest_purchas_inbound&amp;aiv=9e228116](<https://feature.kingdee.com:1026/bos_baseline_a/?formId=bos_list&type=list&billFormId=kdtest_purchas_inbound&aiv=9e228116>) |
