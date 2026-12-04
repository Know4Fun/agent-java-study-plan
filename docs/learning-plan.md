# Agent 开发与 Java 后端日常学习计划

## 目标

以 Agent 应用开发（懂 Agent 的后端）为求职方向，同时补足 Java 后端基础。通过开源项目、工程案例、官方技术博客和论文学习系统行为；以独立费曼复述和迁移推演作为掌握标准。

年度主线是从首次实际开局起 12 个月内拿到认可的 Agent 开发或 AI 后端岗位 Offer。完整的关卡、Boss、奖励和装备路线见[求职晋级地图](learning-game-map.md)。

## 每日完整安排：240 分钟

| 学习内容 | 时间 | 验收单位 |
|---|---:|---|
| Agent 技术研读 | 30 分钟 | 实际读完的一个小节 |
| Java 后端研读 | 30 分钟 | 实际读完的一个小节 |
| Agent 前沿 | 30 分钟 | 一篇文章或论文中的一个明确阅读单元 |
| Agent 工程案例 | 30 分钟 | 一个案例小节、流程图或 PDF 页段 |
| Agent 源码面经 | 60 分钟 | 一道原题及其对应的真实调用链 |
| Java 后端源码面经 | 60 分钟 | 一道原题及其对应的真实调用链 |
| **合计** | **240 分钟** | 四项研读 120 分钟，源码面经 120 分钟 |

默认执行顺序是 **30 分钟基础热身 → Agent 源码面经 60 分钟 → Java 后端源码面经 60 分钟 → 剩余研读 90 分钟**。热身已经计入四项研读的 120 分钟。需要两个基础材料热身时，可先用 60 分钟读两项，再做两段面经，最后完成余下两项研读 60 分钟。每周七天的参考总量为 28 小时。

这是完整学习菜单。没有开始四小时也不代表失败；未完成部分从各自断点续接，不累加成下一天必须补齐的欠账。

## 先开一局：Agent × Java 晋级赛

当启动困难时，从一局 2–5 分钟的短挑战开始。先选一个判断，马上看本地程序的执行回放；可以只打一局并收工。两条路线有各自的段位和后续挑战，Java 21 Demo 不调用外部模型、Redis 或生产服务。

- **Agent 首局：工具结果回传。** 库存工具已经返回 3 件。把结果交给模型，或重查、提前结束。胜利要求是只调用一次、答对库存并正常结束。下一关主题是排队消息和自然退出。
- **Java 首局：用户限流。** 按用户 A、A、B 的顺序接收请求，每位用户额度为一次。胜利要求是 A 首次通过、A 再次被拦、B 通过。下一关主题是重复请求和去重键过期。

晋级赛的胜利表示完成了这场模拟挑战，不代表掌握底层知识。若要进一步学习，再沿真实源码解释实现；每条学习线最终都须通过费曼验收。七天试行从第一次实际选择开始，记录是否有过赢一局后主动想回来再挑战的时刻。

聊天中的每日任务以“一张可直接出招的任务卡”为入口。回复卡片中的选项即可结算，`开始 Agent`、`开始 Java` 可换线，`提示`查看一步示范，`继续`沿当前问题推进，`地图`打开完整关卡总览，`完整路线`展开当天四小时安排。计划入口见[公开版学习地图](learning-game-map.md)。

## 四条技术研读线

### Agent

先理解 Agent Loop、消息与工具结果回传，再读上下文管理、Memory、Harness、任务评测和 Multi-Agent 协作。先用基础教程建立术语，再以开源项目验证机制。重点参考 Datawhale `Hello-Agents`、`Agent-Learning-Hub`、阿里云 `ai-agent-handbook` 和李博杰 `ai-agent-book`。

开源源码路线按当前学习进度接续：Pi → Hermes Agent → WeKnora／DeepSeek Harness → Claude Code → DeepTutor → OpenViking。每次只沿一个实际调用链回答一个问题，区分项目实现和针对新场景的设计推演。

### Java 后端

先推进 Java 集合、泛型、异常、内存模型、线程池和 JVM。之后按 HTTP／Spring MVC → MySQL 索引与事务 → Redis → 消息队列学习。遇到幂等、限流、状态过期和并发问题时，结合真实后端代码与官方文档解释行为。

主读 JavaGuide；用 architect-awesome 查漏，用 athena 练习口述，用 Java-Notes 回顾 HTTP、操作系统与并发概念。具体参考源见 [资料目录](sources.md)。

### Agent 前沿

优先学习 OpenAI、Anthropic 的公开技术范式和相关论文，并扩展到 Google（DeepMind、Google Research、Google Cloud）与 Meta（FAIR）。论文和企业技术报告进入优先调研池；先核对原文和版本，再总结方法、实验范围、消融、局限或反证。

### Agent 工程案例

从业务问题出发，梳理数据流、系统边界、状态、架构取舍、评测证据和运行约束。对企业案例注明原文页码或章节；性能和效果只按原文实际支持的口径描述，不将推断写成事实。

本地资料库的分类名称与用途：

1. `Engineering case learning`：企业实际业务解决方案。
2. `Agent technology learning`：企业分享的 Agent／后端技术。
3. `Open source&Close source project learning`：开源／闭源项目与产品解析。
4. `Research paper learning`（计划新增）：企业、高校和研究机构的论文。

以上仅是本地资料库的分类说明。本公开仓库不复制 PDF 或企业内部资料。

## 来源与主题覆盖

首周四条研读的选读顺序见[首周研读安排](weekly-curriculum.md)。日历用于安排，不会越过未完成的先修或验收断点。

### 企业与开源材料

- 国外技术来源：OpenAI、Anthropic、Google／DeepMind／Google Research／Google Cloud、Meta／FAIR。
- 国内模型厂商：DeepSeek、Qwen（通义千问）、Kimi（月之暗面／Moonshot AI）、智谱 GLM（Z.ai）、MiniMax、小米 MiMo。Agent 应用工程资料进入主线；模型底层技术按需扩展。
- 企业级 Agent 参考： [李博杰《深入理解 AI Agent》](https://github.com/bojieli/ai-agent-book)、[阿里云 AI Agent Handbook](https://github.com/aliyun/ai-agent-handbook)。
- 基础仓库： [self-llm](https://github.com/datawhalechina/self-llm)、[happy-llm](https://github.com/datawhalechina/happy-llm)、[Hello-Agents](https://github.com/datawhalechina/Hello-Agents)、[Agent-Learning-Hub](https://github.com/datawhalechina/Agent-Learning-Hub)。

### 科研论文

优先专题为 **Memory、Harness、Multi-Agent、Self-Improve／Self-Evolve**。检索覆盖企业研究团队、高校及研究机构，不按机构名气配额。每个专题同时查看奠基工作、代表性进展、评测与反证；核实作者单位、论文版本和发表状态。

Self-Improve／Self-Evolve 需标明改进层级：单次任务内反馈、跨任务经验积累、系统演化（提示／工具／工作流／Agent 程序）或模型权重训练。检查经验是否保留、收益能否迁移到未参与优化的任务。

## 费曼验收

每次只验收一个实际读完的小节或一道面经题：

1. **独立复述**：不照抄材料，讲清问题、关键机制、设计理由和适用条件。
2. **独立变式**：改变一个关键条件，推演系统行为或方案选择怎样变化。

两项都独立讲清才标记为“通过”。得到提示后答清记为“待独立复测”。记录实际阅读范围、原话摘要、提示、缺口和续学位置。项目运行成功与个人理解表现分开记录。两项口述只在学习者愿意开始正式验收时进行；短局胜利不等同于验收通过。

## 资料与证据约定

- 主要结论链接到原文、具体章节／页码或源码位置；搜索摘要不代替全文阅读。
- 区分作者陈述、外部核实和分析推断。闭源内部实现无公开证据时标为未知。
- 比较实验或产品效果时检查模型、数据、预算、反馈条件和评测范围。
- 文章、技术报告、预印本与正式发表论文分开标记。
- 计划、索引和学习记录不应伪造未发生的阅读、答题或复现实验。
