package study.arcade;

import com.sun.net.httpserver.HttpExchange;
import com.sun.net.httpserver.HttpServer;

import java.io.IOException;
import java.net.InetAddress;
import java.net.InetSocketAddress;
import java.net.URLDecoder;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.concurrent.Executors;

public final class StudyArcadeServer {
    private static final Path WEB_ROOT = Path.of("web").toAbsolutePath().normalize();

    private StudyArcadeServer() {}

    public static void main(String[] args) throws IOException {
        int port = args.length == 0 ? 8765 : Integer.parseInt(args[0]);
        HttpServer server = HttpServer.create(
                new InetSocketAddress(InetAddress.getByName("127.0.0.1"), port), 0);
        server.createContext("/", StudyArcadeServer::handle);
        server.setExecutor(Executors.newFixedThreadPool(4));
        server.start();
        System.out.println("学习晋级赛已启动：http://127.0.0.1:" + port);
        System.out.println("按 Ctrl+C 停止。");
    }

    private static void handle(HttpExchange exchange) throws IOException {
        String path = exchange.getRequestURI().getPath();

        if (path.equals("/api/agent/play")) {
            handlePlay(exchange, true);
            return;
        }
        if (path.equals("/api/java/play")) {
            handlePlay(exchange, false);
            return;
        }
        if (path.startsWith("/api/")) {
            send(exchange, 404, "application/json; charset=utf-8", "{\"error\":\"Not found\"}");
            return;
        }
        if (!exchange.getRequestMethod().equals("GET")) {
            send(exchange, 405, "text/plain; charset=utf-8", "Method not allowed");
            return;
        }

        String relativePath = path.equals("/") ? "index.html" : path.substring(1);
        Path file = WEB_ROOT.resolve(relativePath).normalize();
        if (!file.startsWith(WEB_ROOT) || !Files.isRegularFile(file)) {
            send(exchange, 404, "text/plain; charset=utf-8", "Not found");
            return;
        }

        String contentType = contentType(file);
        exchange.getResponseHeaders().set("Cache-Control", "no-store");
        byte[] content = Files.readAllBytes(file);
        exchange.getResponseHeaders().set("Content-Type", contentType);
        exchange.sendResponseHeaders(200, content.length);
        try (var output = exchange.getResponseBody()) {
            output.write(content);
        }
    }

    private static void handlePlay(HttpExchange exchange, boolean agentGame) throws IOException {
        if (!exchange.getRequestMethod().equals("POST")) {
            send(exchange, 405, "application/json; charset=utf-8", "{\"error\":\"Use POST\"}");
            return;
        }

        String choice = readChoice(exchange);
        try {
            String response = agentGame
                    ? agentResultJson(AgentLoopDemo.play(choice))
                    : javaResultJson(JavaRateLimitDemo.play(choice));
            send(exchange, 200, "application/json; charset=utf-8", response);
        } catch (IllegalArgumentException invalidChoice) {
            send(exchange, 400, "application/json; charset=utf-8", "{\"error\":\"Unknown choice\"}");
        }
    }

    private static String readChoice(HttpExchange exchange) throws IOException {
        byte[] body = exchange.getRequestBody().readNBytes(2049);
        if (body.length > 2048) {
            throw new IOException("Request body is too large");
        }

        String form = new String(body, StandardCharsets.UTF_8);
        for (String pair : form.split("&")) {
            String[] parts = pair.split("=", 2);
            if (parts.length == 2 && parts[0].equals("choice")) {
                return URLDecoder.decode(parts[1], StandardCharsets.UTF_8);
            }
        }
        return "";
    }

    private static String agentResultJson(AgentLoopDemo.Result result) {
        return "{\"won\":" + result.won()
                + ",\"toolCalls\":" + result.toolCalls()
                + ",\"toolAttempts\":" + result.toolAttempts()
                + ",\"answer\":" + quote(result.answer())
                + ",\"endReason\":" + quote(result.endReason())
                + ",\"trace\":" + stringArray(result.trace()) + "}";
    }

    private static String javaResultJson(JavaRateLimitDemo.Result result) {
        StringBuilder json = new StringBuilder();
        json.append("{\"won\":").append(result.won())
                .append(",\"scope\":").append(quote(result.scope()))
                .append(",\"requests\":[");
        for (int index = 0; index < result.requests().size(); index++) {
            JavaRateLimitDemo.RequestResult request = result.requests().get(index);
            if (index > 0) {
                json.append(',');
            }
            json.append("{\"user\":").append(quote(request.user()))
                    .append(",\"allowed\":").append(request.allowed())
                    .append(",\"explanation\":").append(quote(request.explanation()))
                    .append('}');
        }
        return json.append("]}").toString();
    }

    private static String stringArray(Iterable<String> values) {
        StringBuilder json = new StringBuilder("[");
        boolean first = true;
        for (String value : values) {
            if (!first) {
                json.append(',');
            }
            first = false;
            json.append(quote(value));
        }
        return json.append(']').toString();
    }

    private static String quote(String value) {
        return "\"" + value.replace("\\", "\\\\").replace("\"", "\\\"")
                .replace("\n", "\\n").replace("\r", "\\r") + "\"";
    }

    private static String contentType(Path file) {
        String name = file.getFileName().toString();
        if (name.endsWith(".html")) {
            return "text/html; charset=utf-8";
        }
        if (name.endsWith(".css")) {
            return "text/css; charset=utf-8";
        }
        if (name.endsWith(".js")) {
            return "text/javascript; charset=utf-8";
        }
        return "application/octet-stream";
    }

    private static void send(HttpExchange exchange, int status, String contentType, String body)
            throws IOException {
        byte[] content = body.getBytes(StandardCharsets.UTF_8);
        exchange.getResponseHeaders().set("Content-Type", contentType);
        exchange.sendResponseHeaders(status, content.length);
        try (var output = exchange.getResponseBody()) {
            output.write(content);
        }
    }
}
