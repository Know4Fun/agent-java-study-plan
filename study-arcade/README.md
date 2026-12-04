# Agent × Java 学习晋级赛

两条路线共用同一玩法，各自晋级。每局约 2–5 分钟，做出一个判断后立即看到 Java 21 程序的执行结果和回放。赢一局即可收工；想继续时，再对照源码理解机制。

想先看完整关卡、Boss、通关奖励和装备，打开[学习晋级地图](../docs/learning-game-map.md)。

## 本地开始

需要 JDK 21。运行：

```sh
./run-local.sh
```

然后在同一台电脑访问 <http://127.0.0.1:8765>。按终端提示用 Ctrl+C 停止本地服务。

首次实际选择开始七天玩法试行。每条路线的段位和七天复盘选择保存在当前浏览器的本地存储中，不会自动提交到 Git。可以在学习记录里手动记录通关结果。

## 首局与胜利条件

- **Agent · 工具结果回传**：库存工具已经返回 3 件。把结果交给下一轮模型，避免重复查询；只调用一次、答对库存并正常结束才晋级。
- **Java 后端 · 用户限流**：同一时间窗口收到 A、A、B 三个请求，每个用户额度为一次。A 首次通过、A 再次拦截、B 通过才晋级。

失败时会显示未满足的胜利条件，可以重开并尝试不同操作。胜利代表完成模拟挑战，不代表已经掌握技术原理；学习主线以 [费曼验收规则](../docs/learning-plan.md#费曼验收)为准。

## 单独运行后端挑战

```sh
mkdir -p out
javac --add-modules jdk.httpserver --release 21 -d out src/study/arcade/*.java
java -cp out study.arcade.AgentLoopDemo return-result
java -cp out study.arcade.AgentLoopDemo query-again
java -cp out study.arcade.JavaRateLimitDemo per-user
java -cp out study.arcade.JavaRateLimitDemo global
```

Agent 参数：`return-result`、`query-again`、`stop-now`。Java 参数：`per-user`、`global`、`unlimited`。

## 代码结构

- `src/study/arcade/AgentLoopDemo.java`：Agent 工具结果回传挑战。
- `src/study/arcade/JavaRateLimitDemo.java`：A、A、B 请求限流挑战。
- `src/study/arcade/StudyArcadeServer.java`：只绑定 `127.0.0.1` 的本地页面与对局接口。
- `web/`：晋级赛页面、交互和样式。

固定场景和模拟响应不连接外部模型、Redis 或生产服务。真实代码学习从 [Agent 学习路线](../progress/agent-development.md)和 [Java 学习路线](../progress/java-backend.md)接续。
