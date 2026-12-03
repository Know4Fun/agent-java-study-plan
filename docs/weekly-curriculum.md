# 首周四条研读安排

每会次四条研读各 30 分钟；热身从四项之一中提前使用，仍计入四项研读总时长。遇到小节未读完时，从对应断点接续。表格是参考顺序，不是每天必须打卡完成的清单。

| 会次 | Agent | Java 后端 | Agent 前沿 | Agent 工程案例 |
|---|---|---|---|---|
| **1** | 回看 Hello-Agents ReAct 图，再读 OpenAI Codex Agent Loop 主循环；说明工具结果怎样回到模型。[OpenAI 原文](https://openai.com/index/unrolling-the-codex-agent-loop/#the-agent-loop) | 从 Java 集合的 Set 语义开始，解释去重选择；再比较 `Comparable` 与 `Comparator`。[JavaGuide 集合篇](https://github.com/Snailclimb/JavaGuide/blob/main/docs/java/collection/java-collection-questions-01.md) | Anthropic A14 的 Memory notes 与图 2；说明哪些观察会成为下次可用的笔记。[原文](https://www.anthropic.com/research/components-of-agent-memory) | 选择本地企业 Memory 案例，读业务背景、架构图和方案对比的首个阅读单元；记录 PDF 版本和页码，不上传 PDF。 |
| **2** | 读 Anthropic 上下文工程 A01 第 4 节前半，比较预先加载与按需检索。[原文](https://www.anthropic.com/research/effective-context-engineering-for-ai-agents) | 追 `HashMap.put` 与键比较；推演两个键何时相同。[JavaGuide HashMap](https://github.com/Snailclimb/JavaGuide/blob/main/docs/java/collection/hashmap-source-code.md) | 阅读 OpenAI Codex Harness／App Server 的会话与执行事件接口。[原文](https://openai.com/index/unlocking-the-codex-harness/) | 续读企业 Memory 案例在线信息提取链路，画出输入、处理和写入边界。 |
| **3** | 续读 A01 长程上下文；比较压缩、结构化笔记和子 Agent 各自保留什么。[原文](https://www.anthropic.com/research/effective-context-engineering-for-ai-agents) | 用 `Collections.copy` 说明 `? extends` 与 `? super` 的读写边界。[泛型与通配符](https://github.com/Snailclimb/JavaGuide/blob/main/docs/java/basis/generics-and-wildcards.md) | 阅读 Anthropic Multi-Agent Research 的任务分解与并行研究架构。[原文](https://www.anthropic.com/research/multi-agent-research-system) | 选择一篇企业知识问答／检索案例，画出输入到候选召回的主链路，并列出评测证据。 |
| **4** | 阅读 Hello-Agents Memory 小节，讲清写入、召回、整合或遗忘机制。[第 8 章](https://github.com/datawhalechina/Hello-Agents/tree/main/docs/chapter8) | 区分受检查和非受检查异常；用 I/O 失败解释异常处理边界。[JavaGuide 异常](https://github.com/Snailclimb/JavaGuide/blob/main/docs/java/basis/java-basic-questions-03.md) | 阅读 Anthropic 长程 Agent 的初始化与执行交接。[原文](https://www.anthropic.com/research/effective-harnesses-for-long-running-agents) | 续读检索案例，从候选筛选到重排／答案生成定位质量控制点；区分展示结果和未证实部分。 |
| **5** | 阅读 Hello-Agents 工具定义小节，说明工具名称、参数和用途如何帮助模型选择。[第 7 章](https://github.com/datawhalechina/Hello-Agents/tree/main/docs/chapter7) | 用 `volatile` 与 `count++` 区分可见性和原子性。[JavaGuide JMM](https://github.com/Snailclimb/JavaGuide/blob/main/docs/java/concurrent/jmm.md) | 阅读 OpenAI 自我改进税务 Agent 案例，追踪人工纠正怎样形成可复用评测。[原文](https://openai.com/index/building-self-improving-tax-agents-with-codex/) | 阅读 Agent 工作流的版本契约、执行边界和证据门禁，区分运行约束与验收条件。 |
| **6** | 阅读 Hello-Agents Reflection 小节，说明一次任务内如何根据反馈修改输出。[第 4 章](https://github.com/datawhalechina/Hello-Agents/blob/main/docs/chapter4/第四章%20智能体经典范式构建.md#44-reflection) | 推演有界队列逐渐填满时线程池何时排队、扩线程或拒绝任务。[JavaGuide 线程池](https://github.com/Snailclimb/JavaGuide/blob/main/docs/java/concurrent/java-thread-pool-summary.md) | 阅读 Anthropic 长时应用 Harness 设计，关注生成者和评估者如何定义可验证的完成条件。[原文](https://www.anthropic.com/research/harness-design-long-running-apps) | 读多角色业务流程图，标出 Agent 角色、交接点和可观察的动作结果。 |
| **7** | 阅读 Hello-Agents Agent 评估小节，为工具任务定义可观察的成功条件。[第 12 章](https://github.com/datawhalechina/Hello-Agents/tree/main/docs/chapter12) | 区分线程栈、栈帧和堆；口述一次方法调用涉及的数据区。[JavaGuide JVM](https://github.com/Snailclimb/JavaGuide/blob/main/docs/java/jvm/memory-area.md) | 回到 Anthropic Multi-Agent 评测，讨论收益在哪些任务和预算下成立。[原文](https://www.anthropic.com/research/multi-agent-research-system) | 读一个企业 Agent 工作流的架构演进图；标记已落地机制、效果证据与未来设想。 |

## 每次的两个源码面经时段

首周研读之外，Agent 和 Java 源码面经各安排 60 分钟。开始前先独立试答一道当前待复测原题，再沿项目真实调用链核对，最后回到问题复述并做一个变化场景。具体题目与代码取决于用户当前私有项目的进度，因此本公开仓库只列主题入口，不发布私人题库：

- Agent 优先接 Pi Agent Loop 的自然退出、工具结果回写、参数截断和执行边界，再按项目路线推进。
- Java 后端优先接 Redis `SET NX`／`setIfAbsent` 与 TTL 到期后的幂等边界，再按 Java 后端路线推进。

开源教材和企业级 Agent 来源入口见[参考资料范围](sources.md)。
