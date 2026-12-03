# Agent 学习进度

## 技术研读

- **已读范围**：Hello-Agents 第 4 章 ReAct 图和 `ReActAgent.run()` 主循环。
- **已有证据**：能够在引导下说明步数上限与 `Finish` 对结束回合的影响。
- **待独立复测**：工具结果怎样作为消息交回模型，以及下一次模型请求如何继续循环。
- **建议下一步**：先不看答案，复述“工具结果 → 对话状态 → 下一次模型请求 → 结束条件”；再对照 [OpenAI Codex Agent Loop](https://openai.com/index/unrolling-the-codex-agent-loop/#the-agent-loop)。

## 源码学习

- **当前项目**：Pi Agent Loop。
- **已经练过的主题**：工具调用与结果回写；`steer()` 和 `followUp()` 队列语义；预算与退出条件；工具 Schema／权限边界。
- **状态**：其中 Q03／Q04 对应的若干解释曾在提示后完成，不能标记为独立通过。
- **待复测**：自然退出条件、队列为空时的结束、参数截断后为何跳过工具执行，以及默认权限与隔离环境的区别。
- **下一步**：回到 Pi Agent Loop 当前版本的 `runLoop()`，先独立解释何时继续、何时退出，再追代码分支。

## 后续项目路径

Pi → Hermes Agent → WeKnora／DeepSeek Harness → Claude Code → DeepTutor → OpenViking。项目顺序只是路线，是否进入下一项以当前主题验收为准。
