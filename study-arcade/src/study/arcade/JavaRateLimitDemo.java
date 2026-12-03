package study.arcade;

import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

/**
 * A deterministic fixed-window rate-limit challenge for requests A, A, B.
 */
public final class JavaRateLimitDemo {
    private JavaRateLimitDemo() {}

    public record RequestResult(String user, boolean allowed, String explanation) {}

    public record Result(
            boolean won,
            String scope,
            List<RequestResult> requests) {}

    public static Result play(String choice) {
        if (!choice.equals("global") && !choice.equals("per-user") && !choice.equals("unlimited")) {
            throw new IllegalArgumentException("Unknown Java rate-limit choice");
        }

        Map<String, Integer> used = new LinkedHashMap<>();
        List<RequestResult> results = new ArrayList<>();
        List<String> users = List.of("A", "A", "B");

        for (String user : users) {
            if (choice.equals("unlimited")) {
                results.add(new RequestResult(user, true, "未设置额度，直接放行"));
                continue;
            }

            String key = choice.equals("global") ? "all-users" : user;
            int alreadyUsed = used.getOrDefault(key, 0);
            boolean allowed = alreadyUsed < 1;

            if (allowed) {
                used.put(key, alreadyUsed + 1);
            }

            String explanation = allowed
                    ? "当前额度可用"
                    : choice.equals("global")
                            ? "全局额度已被前面的请求用完"
                            : "用户 " + user + " 的额度已用完";
            results.add(new RequestResult(user, allowed, explanation));
        }

        boolean won = results.get(0).allowed()
                && !results.get(1).allowed()
                && results.get(2).allowed();
        String scope = switch (choice) {
            case "global" -> "全局限额";
            case "per-user" -> "按用户限额";
            default -> "不设限额";
        };
        return new Result(won, scope, List.copyOf(results));
    }

    public static void main(String[] args) {
        String choice = args.length == 0 ? "per-user" : args[0];
        Result result = play(choice);
        System.out.println("胜利：" + result.won());
        System.out.println("规则：" + result.scope());
        for (RequestResult request : result.requests()) {
            String status = request.allowed() ? "放行" : "拦截";
            System.out.println("  用户 " + request.user() + "：" + status + "，" + request.explanation());
        }
    }
}
