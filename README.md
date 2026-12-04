# Agent 开发与 Java 后端学习计划

这是一个**个人自用**的学习记录仓库，面向 Agent 应用开发与 Java 后端岗位。主要用途是维护学习计划、标记每天的续读断点、保存费曼复述和掌握状态，并通过 Git 追踪学习过程中的变化。它不是正式课程或面向公众的教学项目。

学习分为四条技术研读线与两条源码面经线；每条线保留独立断点。虽然仓库公开可读，进度记录仍以学习者本人为准。

## 从哪里开始

1. 打开 [学习晋级地图](docs/learning-game-map.md)，先看六关主线、当前 Boss 和通关奖励。
2. 通过 [学习总计划](docs/learning-plan.md) 查看四小时路线与验收规则。
3. 学习难以启动时，先玩一局 [Agent × Java 晋级赛](study-arcade/README.md)。一局约 2–5 分钟，赢一局就可以收工。
4. 查看 [首周四条研读安排](docs/weekly-curriculum.md)，据实际进度选择下一小节。
5. 需要知道续读位置时，打开 [学习进度](progress/README.md)。状态按实际证据更新；未记录的内容不视为已完成。
6. 每次学习后复制 [学习记录模板](progress/learning-log-template.md)，记录实际读到的范围、独立复述、帮助和变式结果。

## 学习路线

| 方向 | 内容 |
|---|---|
| Agent 技术研读 | Agent 基础、运行循环、工具和上下文、Memory、Harness、Multi-Agent、评测与演化 |
| Java 后端研读 | 集合、泛型、异常、并发、JVM，再到 HTTP／Spring、MySQL、Redis 和消息队列 |
| Agent 前沿 | OpenAI、Anthropic、Google、Meta 的技术范式及相关科研论文 |
| Agent 工程案例 | 企业实际业务解决方案与架构取舍 |
| Agent 源码面经 | 从开源 Agent 项目调用链和运行行为解释问题 |
| Java 后端源码面经 | 从真实后端调用链、状态和数据行为解释问题 |

完整的来源范围、时间分配和验收规则见 [docs/learning-plan.md](docs/learning-plan.md)。

## 公开内容边界

本仓库只维护学习计划、脱敏后的主题进度、公开资料链接和晋级赛示例。不会把个人面经题库、完整口述、私有项目代码、原始 PDF 或本地文件路径放入仓库。资料库目录名称仅用于说明分类；原始企业文章和论文仍由学习者在本地按授权保存。

仓库当前没有声明开源许可证。公开可读不等于授予复制、修改或再发布许可。

## VCS 记录方式

每次实际学习后更新 `progress/` 中对应主题或新增一条记录，再提交一个小而清楚的 commit。例如：

```text
docs(progress): record Agent loop retell
docs(progress): update Java Redis checkpoint
```

浏览器晋级赛的段位保存在浏览器本地存储中，不会自动同步到 Git。可在学习记录中手动记下通关结果；费曼验收才用于判断是否掌握。
