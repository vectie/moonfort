<img align="right" src="assets/moonfort.svg" width="88" height="88" alt="MoonFort" />

# MoonFort

[English](README.md) | [产品契约](docs/PRODUCT_CONTRACT.md)

MoonFort 是 MoonSuite 的执行沙箱边界，与 MoonDesk 虚拟文件系统刻意分离。虚拟文件系统负责描述并约束工作区路径，MoonFort 则控制进程能够读取、写入、运行、连接以及消耗的资源范围。

本仓库包含与后端无关的契约定义、受监督的本地 macOS 与 Linux 后端，以及默认拒绝的 AEN/Firecracker 适配器。一次性执行器只接受不透明的审批 ID，原子消费受信任的单次授权，并从执行器自有的配置中解析所有路径、可执行文件、凭据和部署上限。两类后端均不存在无沙箱回退路径。

## 当前状态

### 授权与保留产物检查能力

在 SQLite 工作台中，操作者可直接[下载当前展示的实际记录](docs/PORTABLE_SQLITE_WORKBENCH.md#download-the-records-you-are-inspecting)，导出为可复用的 CSV 或精确带类型的 JSON，涵盖数据表分页、查询结果或选中的分类与数值区间成员，无需重新拼装命令行查询。

分析保留结果时，可以[交叉统计两列 SQLite 分类字段](docs/PORTABLE_SQLITE_CROSSTAB.md)，对照计数矩阵，并查看每个交叉项对应的原始记录，全程不修改也不执行原始产物。

需要离线起草受限命令请求时，可借助本地生成的表单[编写有界命令 REQUEST](docs/GRANT_REQUEST_AUTHORING.md)。打开 v3 模板，逐项编辑参数与资源上限，预览精确作用域，再下载普通请求文件。该流程不会审批、发布或执行授权。

正式发布授权之前，可以先[预演候选授权](docs/GRANT_REHEARSAL.md)：对照受信任策略校验实际候选内容，修正字段，复核精确作用域，最后只显式发布未经改动的已复核候选。预演本身绝不发布或执行授权。

排查交错事件时，运行 `browse-retention timeline --mapping timeline.json` 可[将保留的 JSONL 日志按时间顺序合并为时间线](docs/RETAINED_EVENT_TIMELINES.md)。指定日志路径、规范 UTC 时间戳字段与标量列后，即可导出全部事件，附带原始路径和行号回溯，以及绑定摘要的来源与候选上下文。

尚不清楚诊断信息位于哪个文件时，可用 `browse-retention search-all --query error --ignore-case --prefix logs/` [跨保留运行产物全文检索](docs/RETAINED_RUN_SEARCH.md)。支持按路径和行号继续翻页，显式标出被跳过的二进制文件或超大文件，并导出绑定回执与匹配文件精确指纹的 JSON 结果。

面对行序重排的报表版本，使用 `compare-retained-csv PATH --key-columns 1,2` 能[按键列比对保留的 CSV 记录](docs/RETAINED_CSV_COMPARISON.md)。可以查看新增、删除和变更记录的前后单元格精确值，也能导出可复用的 CSV 复核表。

查看结构化报表数据时，`browse-retention table PATH` 支持[浏览已校验的保留 CSV 表格](docs/RETAINED_CSV_TABLES.md)，可筛选列、按精确单元格值过滤、按逻辑行继续翻页，并导出可复用的 CSV 子集或溯源 JSON。

定位高频诊断分组时，`browse-retention summarize-csv checks.csv --group-by 2,3` 可[汇总保留 CSV 行](docs/RETAINED_CSV_SUMMARIES.md)，导出精确键值计数、原始行回溯及候选溯源。分组前可选用过滤条件，先筛出错误记录。

补充负责人、标签或外部参考字段时，运行 `browse-retention enrich-csv PATH --lookup LOCAL-FILE --source-key N --lookup-key N` 即可[用本地查找表丰富保留 CSV](docs/RETAINED_CSV_ENRICHMENT.md)。命令会导出左连接后的可复用 CSV 候选，附带来源、查找表和输出指纹，保留全部源行且不改动原始证据。

合并分片报表时，可以通过绑定指纹的显式清单[整合保留 CSV 分片](docs/RETAINED_CSV_STACKS.md)。模式一致的分片会合并为一份可复用 CSV，附带原始文件与行号定位，并完整保留重复观测记录。原始产物保持不变，候选文件单独携带派生上下文。

复核前需要修正生成报表时，`browse-retention edit-csv PATH --recipe local-edits.json` 支持[将保留 CSV 编辑为本地候选](docs/RETAINED_CSV_DRAFTS.md)。配方按显式顺序位置修改单元格、删除数据行或追加新行，并锁定已检查的源指纹。原始表头与保留字节不变，导出的 CSV 单独附带配方与候选上下文。

检索单个文本文件中的诊断或复核行时，`browse-retention search PATH --query TEXT` 可[搜索已校验的保留文本](docs/RETAINED_TEXT_SEARCH.md)，支持带行号摘录、可续读分页、ASCII 忽略大小写匹配及 JSON 输出。

查看文本变更时，`cmd/diff-retention` 可[导出两次保留运行之间已校验的统一差异](docs/RETAINED_TEXT_DIFF.md)，保留上下文与原始回执标识，便于核对生成源码、配置或报表的变化。

多文件协同复核时，`browse-retention bundle` 能[导出选定文件的 ZIP 复核包](docs/RETAINED_REVIEW_BUNDLE.md)，内含精确产物字节及绑定回执的清单。导出结果仅作复核副本，不属于晋升操作。

做只读迭代对照时，先用 `cmd/compare-retention` [比对两次保留运行的产物清单](docs/RETAINED_RUN_COMPARISON.md)，再通过保留产物浏览器校验并导出选定字节。比对不会执行也不会晋升产物。

### 核心架构与安全边界

- `sandbox/` 包含策略配置文件、不可变摘要、命令预检、回执、生命周期管理、私有工作区物化、暂存区清点与差异计算、晋升流程及本地后端。
- 命令默认采用预分词的 `Exec` 结构。Shell 文本属于单独的兼容能力，必须显式加入白名单。
- 本地后端在启动前即刻规范化根目录与可执行文件绑定。macOS 在 `sandbox-exec` 下以 `(deny default)` 起步。Linux 使用 bubblewrap 隔离 user/mount/PID/network 命名空间，丢弃全部能力，禁用嵌套用户命名空间，不挂载宿主机根目录。两套后端均只暴露私有工作区副本，阻断网络访问，并将持久写入隔离在独立暂存目录中。
- 后端可用性依靠行为探针实测，而非检查二进制是否存在：暂存目录必须可写，规范工作区必须既不可读也不可写，Linux 命名空间不得存在宿主机网络路由。
- 原生监督器创建独立会话与进程组，施加单进程 CPU、地址空间、文件大小和打开文件数限制，监控同进程组进程数与暂存区总字节数，采用单调时钟截止时间，截断合并输出上限，并在直接子进程退出后清理同会话后代进程。如果后代进程通过 `setsid` 脱离会话，监督器不会被挂起，该次运行将转为 `Refused` 并标记清理未验证。本地回执会明确列出共享内核后端无法验证的聚合 CPU/内存、硬磁盘/进程配额及 inode 配额。macOS 还会标出脱离会话的后代进程，以及原生启动器自身虚拟内存已超过请求上限时的单进程地址空间未验证项。Linux 则统计完整的 `/proc` 后代树，避免子进程借 `setsid` 绕过采样进程数上限。
- 暂存区清点不跟随符号链接。变更路径均为相对路径，显式晋升前会重新校验指纹，再逐文件原子重命名。规范 MoonBook 文件绝不批量回拷。
- 缺少强制隔离措施时一律返回 `Refused`，不会回退到宿主机直接运行。由于 `sandbox-exec` 与 bubblewrap 仍与宿主机共享内核，属于尽力而为的边界，本地运行始终报告 `Degraded` 且需显式启用。
- `aen_backend/` 封装有界 HTTP/Connect 传输、带鉴权的内容寻址工作区制备、基于不可变执行器镜像与只读工作区磁盘的标准 AEN 冷启动、固化的客体内部 overlay/工具/限额证明与监督、结构化暂存区变更、已验证的租约与虚拟机清理，以及完整生命周期操作。缺少部署组件时直接拒绝，绝不静默回退或夸大隔离保证。
- `executor/` 负责有界 IPC、受信任的工作区/工具/后端注册表、单次授权、完整审批与命令摘要、私有暂存区以及不透明 TTL 保留。启动任何后端逻辑前，原生属主与权限检查会拒绝不安全的配置、注册表、可执行文件、授权存储及父目录路径。
- 当命令输出触及审批硬上限或超出可配置的模型预算时，完整输出会存入独立的执行器私有产物池。未超限的小体积完整输出直接内联返回，不产生额外产物 I/O。溢出回执仅暴露头尾摘要投影，附带由 HMAC 绑定的不透明引用，记录字节数、SHA-256、媒体类型与过期时间。读取时会重新核验运行记录及审批/命令绑定，绝不暴露宿主机路径。
- `cmd/executor` 是面向 MoonClaw 的 v3 仅审批 ID JSON 边界，从接口构造上拒绝调用方传入的策略配置或后端参数。`cmd/grant-publisher` 是窄范围的受验发布边界，使 MoonClaw 无需直接写入审批存储。`cmd/promote-retention` 是绑定摘要的已复核晋升边界，`cmd/main` 则输出契约接口面供集成检查使用。
- `cmd/read-command-output` 通过有界可续读 JSON 字节分页读取已签名的完整输出产物，或通过 `--export` 一次性将校验通过的完整文件写入标准输出。该命令绝不重跑执行，也不会晋升暂存区。操作流程与独立宿主机客户端集成边界见 [docs/COMMAND_OUTPUT_RETRIEVAL.md](docs/COMMAND_OUTPUT_RETRIEVAL.md)。
- `cmd/browse-retention` 负责列出与筛选现有保留结果中的生成文件，预览选定字节，并导出校验通过的精确文件供审查。六文件示例、CLI 用法、字节上限及独立的已复核晋升步骤见 [docs/RETAINED_ARTIFACT_BROWSER.md](docs/RETAINED_ARTIFACT_BROWSER.md)。
- [docs/IMPLEMENTATION_PLAN.md](docs/IMPLEMENTATION_PLAN.md) 记录架构方案与安全决策。
- [docs/AEN_PROVISIONER_CONTRACT.md](docs/AEN_PROVISIONER_CONTRACT.md) 定义受信任工作区 OCI 制备服务与不可变客体辅助程序的精确部署契约。
- [docs/COMPLETION_AUDIT.md](docs/COMPLETION_AUDIT.md) 是逐项核验的发布门禁。包级测试或模拟传输只有在验证了指定对抗行为时才算有效证据。在宣称生产就绪前，必须完成真实本地宿主机与 AEN 部署演练。
- [docs/PROMOTION_RECOVERY_INSPECTION.md](docs/PROMOTION_RECOVERY_INSPECTION.md) 定义锁定晋升声明的有界只读运维取证契约。
- `scripts/audit-moonclaw-execution-boundary.sh` 是 CI 强制门禁，拒绝在任何第一方 MoonClaw 生产包中直接引入原生进程执行权限。当前集成检出已通过校验。窄范围基础设施白名单与语义绕过分类见 [docs/EXECUTION_BOUNDARY_GUARD.md](docs/EXECUTION_BOUNDARY_GUARD.md)。

本地后端并非面向任意不可信代码的生产级沙箱。处理不可信负载时请保持严格默认配置：默认选用 AEN microVM 后端，除非部署环境独立证明每一项请求的资源上限、挂载约束和网络属性，否则拒绝执行。

## 检查生成的测试结果

使用 `browse-retention junit-csv reports/tests.xml` 可[将保留的 JUnit XML 转为测试用例 CSV](docs/RETAINED_JUNIT_REPORTS.md)，查看通过、失败、报错或跳过的检查项，附带完整诊断、精确耗时字符串和原始 XML 行号。随附上下文将派生 CSV 绑定到原始保留文件。

使用 `browse-retention tap-csv results.tap --failures` 可[检查保留的 TAP 测试输出](docs/RETAINED_TAP_REPORTS.md)，浏览测试状态、SKIP/TODO 说明和诊断文本，并支持回溯原始报告行号。配套上下文明确区分跳过、计划外和提前中止的测试运行。

## 检查嵌套的保留 JSON

处理按行切分的日志时，运行 `browse-retention jsonl-csv diagnostics.jsonl --mapping columns.json` 可[将保留的 JSONL/NDJSON 记录转为 CSV](docs/RETAINED_JSONL_CSV.md)。可挑选嵌套标量字段，保留精确数值拼写，并通过生成的物理源行号列回溯原始记录。跳过空白分隔行须显式传入 `--skip-blank-lines`。

要在电子表格中复用报表记录，可用 `browse-retention json-csv PATH --mapping columns.json` [将保留的 JSON 数组投影为 CSV](docs/RETAINED_JSON_CSV.md)，从嵌套字段抽取有序命名列，并保留来源、映射和输出上下文。

浏览保留对象的键与数组元素时，可运行 `browse-retention json` 抽取带类型的子树及其来源上下文，详见[保留 JSON 浏览指南](docs/RETAINED_JSON_EXPLORER.md)。

需要修正字段、剔除草稿数据或追加行以供复用时，可通过 `browse-retention edit-json PATH --recipe local-edits.json` 应用[本地 JSON 编辑配方](docs/RETAINED_JSON_DRAFTS.md)。命令会导出新候选及来源/配方溯源，原始保留文件保持不变。候选创建与复核晋升彼此独立。

## 保留的静态分析结果

运行 `browse-retention sarif-csv reports/findings.sarif < receipt-binding.json` 可跨次运行将绑定回执的 SARIF 2.1.0 发现导出为 CSV，解析驱动规则与产物索引，并保留 JSON Pointer 以便定位来源。输出格式、支持的内联子集与上限见[保留 SARIF 报告](docs/RETAINED_SARIF_REPORTS.md)。该命令仅解析已有报告，不执行扫描分析，不计算有效严重级别，也不晋升产物。

## 离线比对覆盖率证据

运行 `python3 tools/coverage_review.py before.zip after.zip --report reports/coverage.info` 可[跨保留复核 ZIP 包审查行覆盖率变化](docs/PORTABLE_COVERAGE_REVIEW.md)。工具会合并重复的 LCOV 测试观测，展示变更的覆盖率坐标与校验和冲突，并导出附带原始回执及报告行溯源的 JSON 或 CSV。该流程属于本地证据审查，不能充当代码等价的回归证明，也不具备执行或晋升权限。

## 检查保留的数据库结果

通过 `python3 tools/sqlite_review.py review.zip --database results/review.sqlite schema` 可[探索保留复核 ZIP 中的 SQLite 数据表](docs/PORTABLE_SQLITE_REVIEW.md)。在本地 JSON 配方中指定存储列、精确类型过滤和排序后，即可按源行定位分页查看记录，并导出附带回执、数据库、筛选和输出指纹的带类型 JSON/CSV。整个过程仅读取自包含数据库副本，不修改保留输出，也不重跑原始负载。

通过 `summarize --selection owner-status.json` 搭配 `group-rows` 及同一份锁定配方与选中类型键，可[找出最大分组并下钻原始行](docs/PORTABLE_SQLITE_SUMMARIES.md)。工具可对比精确数值总和、均值和极值，统计缺失值与非数值计数，并按绑定回执的定位符分页查看原始记录。导出的 JSON 与 CSV 均为本地复核副本。

在同一工具中运行 `related --selection reference.json` 可[沿保留行追踪其引用的记录](docs/PORTABLE_SQLITE_RELATIONS.md)。先用 `schema` 发现声明的外出外键，锁定已检查的数据库摘要与行定位符，再查看失败样本对应的运行记录或配置。JSON/CSV 分页保留父行定位、子引用值和回执上下文，并将 NULL 及未匹配引用显式呈现。该命令为只读审查。

运行 `referencing --selection children.json` 可[查看引用某条保留运行或配置的记录](docs/PORTABLE_SQLITE_REFERENCING.md)。通过 `schema` 发现声明的传入外键后，选中精确父行，过滤并分页查看子记录，导出带来源与候选指纹的带类型 JSON/CSV，同时保留父列亲和性与排序规则。该命令属于单跳证据检查，并非影响面证明。

运行 `compare after.zip --selection comparison.json` 可[按带类型业务键比对两份保留的 SQLite 结果快照](docs/PORTABLE_SQLITE_COMPARISON.md)。锁定双侧已检查的数据库摘要并选定稳定键列后，即可导出完整有界的新增、删除和变更记录（JSON 或 CSV）。rowid 重排不会误报变更，双侧均保留精确源定位与回执供后续核查。
