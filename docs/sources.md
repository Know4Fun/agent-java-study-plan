# 参考资料范围

本页记录稳定的公开来源入口。具体选读文章和版本应在学习记录中补充日期、章节与实际阅读范围。

## Agent 基础与工程

| 来源 | 用途 |
|---|---|
| [self-llm](https://github.com/datawhalechina/self-llm) | 本地模型运行、推理框架与模型服务部署基础 |
| [happy-llm](https://github.com/datawhalechina/happy-llm) | Transformer、训练与大模型应用基础，按问题选读 |
| [Hello-Agents](https://github.com/datawhalechina/Hello-Agents) | Agent 范式、工具、Memory、上下文和评测的中文入门 |
| [Agent-Learning-Hub](https://github.com/datawhalechina/Agent-Learning-Hub) | Agent 应用、Harness、协作和评测的专题路径 |
| [李博杰《深入理解 AI Agent》](https://github.com/bojieli/ai-agent-book) | Agent Loop、Memory 等工程原理与配套示例 |
| [阿里云 AI Agent Handbook](https://github.com/aliyun/ai-agent-handbook) | 企业级 Agent 应用方案和案例 |

## 官方前沿来源

优先从厂商官方研究和工程博客检索主题相关文章：

- OpenAI、Anthropic。
- Google DeepMind、Google Research、Google Cloud。
- Meta AI／FAIR。
- DeepSeek、Qwen（通义千问）、Kimi（月之暗面／Moonshot AI）、智谱 GLM（Z.ai）、MiniMax、小米 MiMo。

重点关注 Memory、Harness、Multi-Agent、Self-Improve／Self-Evolve；Agent 应用开发范式进入主线，模型结构和训练算法进入扩展研读。

## 科研论文

搜索企业研究团队、高校和其他研究机构的论文。候选方向包括但不限于：

- Memory：MemGPT、Agent 长期记忆、记忆评测与遗忘机制。
- Harness：SWE-agent 等 Agent–Computer Interface 与执行控制工作。
- Multi-Agent：协作架构、通信开销、失败模式、单 Agent 对照研究。
- Self-Improve／Self-Evolve：Self-Refine、经验积累、Agent 程序自动改进和迁移评测。

上述是检索起点，不代表完成全文阅读或复现实验。记录论文原始链接、作者单位、版本、发表类型与实际阅读页段。

## Java 与后端

| 来源 | 用途 |
|---|---|
| [JavaGuide 网站](https://javaguide.cn) · [GitHub](https://github.com/Snailclimb/JavaGuide) | Java 基础主读材料：集合、泛型、异常、并发、JVM 和后端组件 |
| [architect-awesome](https://github.com/xingshaocheng/architect-awesome) | 后端知识图谱，按主题查漏并继续追原始文档 |
| [athena](https://github.com/ZhongFuCheng3y/athena) | 按学完的主题挑面试追问练口述 |
| [Java-Notes](https://github.com/PansonPanson/Java-Notes) | 回顾 HTTP、操作系统和并发概念 |
| [JDK 21 ThreadPoolExecutor](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/concurrent/ThreadPoolExecutor.html) | 核对 Java 21 线程池 API 行为 |
| [JVM Specification §2.5](https://docs.oracle.com/javase/specs/jvms/se21/html/jvms-2.html#jvms-2.5) | 核对运行时数据区域定义 |
| [Spring 声明式事务](https://docs.spring.io/spring-framework/reference/data-access/transaction/declarative/annotations.html) | 核对事务声明和代理行为 |
| [MySQL InnoDB 事务模型](https://dev.mysql.com/doc/refman/8.4/en/innodb-transaction-model.html) | 核对事务与锁相关语义 |
| [Redis SET](https://redis.io/docs/latest/commands/set/) | 核对 NX、EX／PX 等命令选项 |
| [Kafka 消息投递语义](https://kafka.apache.org/41/design/design/#message-delivery-semantics) | 理解消息投递保证与重复处理边界 |

## 工程案例阅读卡

阅读企业案例时记录：业务问题、约束与规模、数据流、架构取舍、失败处理、评测口径、作者证据和未公开部分。资料库原有分类为：

1. `Engineering case learning`
2. `Agent technology learning`
3. `Open source&Close source project learning`
4. `Research paper learning`（计划新增）

本仓库不包含本地 PDF。请通过各资料原始公开来源阅读，并遵守来源许可。
