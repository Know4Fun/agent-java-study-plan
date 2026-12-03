package study.arcade;

import java.util.ArrayList;
import java.util.List;

/**
 * A deterministic miniature of the tool-result handoff in an agent loop.
 * No model or external service is called.
 */
public final class AgentLoopDemo {
    private AgentLoopDemo() {}

    public record Result(
            boolean won,
            int toolCalls,
            int toolAttempts,
            String answer,
            String endReason,
            List<String> trace) {}

    public static Result play(String choice) {
        List<String> trace = new ArrayList<>();
        trace.add("模型请求：查询商品 SKU-7 的库存");
        trace.add("库存工具返回：3 件");

        return switch (choice) {
            case "return-result" -> {
                trace.add("消息历史：写入工具结果「3 件」");
                trace.add("下一轮模型：读取工具结果并回答「库存 3 件」");
                trace.add("Agent 结束：已生成最终答案");
                yield new Result(true, 1, 1, "库存 3 件", "正常完成", List.copyOf(trace));
            }
            case "query-again" -> {
                trace.add("下一轮模型：再次请求查询库存");
                trace.add("预算检查：本局只允许 1 次工具调用");
                trace.add("Agent 结束：工具调用预算耗尽");
                yield new Result(false, 1, 2, "尚未给出答案", "超过工具调用预算", List.copyOf(trace));
            }
            case "stop-now" -> {
                trace.add("Agent 提前结束：工具结果没有进入最终回答");
                yield new Result(false, 1, 1, "尚未给出答案", "提前结束", List.copyOf(trace));
            }
            default -> throw new IllegalArgumentException("Unknown Agent choice");
        };
    }

    public static void main(String[] args) {
        String choice = args.length == 0 ? "return-result" : args[0];
        print(play(choice));
    }

    private static void print(Result result) {
        System.out.println("胜利：" + result.won());
        System.out.println("工具请求：" + result.toolAttempts() + " 次，实际执行：" + result.toolCalls() + " 次");
        System.out.println("回答：" + result.answer());
        System.out.println("结束原因：" + result.endReason());
        result.trace().forEach(step -> System.out.println("  " + step));
    }
}
