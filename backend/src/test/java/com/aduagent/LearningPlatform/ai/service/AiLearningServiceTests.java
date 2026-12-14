package com.aduagent.LearningPlatform.ai.service;

import com.sun.net.httpserver.HttpServer;
import org.junit.jupiter.api.Test;
import org.springframework.http.HttpMethod;
import org.springframework.http.MediaType;
import org.springframework.http.client.SimpleClientHttpRequestFactory;
import org.springframework.test.web.client.MockRestServiceServer;
import org.springframework.web.client.RestClient;

import java.io.IOException;
import java.net.InetSocketAddress;
import java.nio.charset.StandardCharsets;
import java.util.List;
import java.util.Map;
import java.util.concurrent.atomic.AtomicReference;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertInstanceOf;
import static org.junit.jupiter.api.Assertions.assertTrue;
import static org.springframework.test.web.client.match.MockRestRequestMatchers.content;
import static org.springframework.test.web.client.match.MockRestRequestMatchers.method;
import static org.springframework.test.web.client.match.MockRestRequestMatchers.requestTo;
import static org.springframework.test.web.client.response.MockRestResponseCreators.withSuccess;

class AiLearningServiceTests {

    @Test
    void forwardsGetRequestsToLearningApiWithAuthenticatedLearnerId() {
        RestClient.Builder builder = RestClient.builder();
        MockRestServiceServer server = MockRestServiceServer.bindTo(builder).build();
        AiLearningService service = new AiLearningService(
                builder.baseUrl("http://localhost:8000").build()
        );

        server.expect(requestTo(
                        "http://localhost:8000/api/learning/courses?student_id=42"
                ))
                .andExpect(method(HttpMethod.GET))
                .andRespond(withSuccess(
                        "[{\"id\":\"java-dsa\"}]",
                        MediaType.APPLICATION_JSON
                ));

        Object response = service.forward(HttpMethod.GET, "/courses", 42L, null);

        List<?> courses = assertInstanceOf(List.class, response);
        Map<?, ?> firstCourse = assertInstanceOf(Map.class, courses.get(0));
        assertEquals("java-dsa", firstCourse.get("id"));
        server.verify();
    }

    @Test
    void overwritesClientLearnerIdAndForwardsBodiesToLearningApi() {
        RestClient.Builder builder = RestClient.builder();
        MockRestServiceServer server = MockRestServiceServer.bindTo(builder).build();
        AiLearningService service = new AiLearningService(
                builder.baseUrl("http://localhost:8000").build()
        );

        server.expect(requestTo("http://localhost:8000/api/learning/roadmaps"))
                .andExpect(method(HttpMethod.POST))
                .andExpect(content().contentTypeCompatibleWith(MediaType.APPLICATION_JSON))
                .andExpect(content().json(
                        "{\"goal\":\"Learn Java\",\"student_id\":\"42\"}"
                ))
                .andRespond(withSuccess(
                        "{\"id\":\"roadmap-1\"}",
                        MediaType.APPLICATION_JSON
                ));

        Map<?, ?> response = assertInstanceOf(
                Map.class,
                service.forward(
                        HttpMethod.POST,
                        "/roadmaps",
                        42L,
                        Map.of("goal", "Learn Java", "student_id", "attacker")
                )
        );

        assertEquals("roadmap-1", response.get("id"));
        server.verify();
    }

    @Test
    void simpleRequestFactoryForwardsJsonBodies() throws IOException {
        AtomicReference<String> receivedBody = new AtomicReference<>();
        HttpServer server = HttpServer.create(
                new InetSocketAddress("127.0.0.1", 0),
                0
        );
        server.createContext("/api/learning/roadmaps", exchange -> {
            receivedBody.set(new String(
                    exchange.getRequestBody().readAllBytes(),
                    StandardCharsets.UTF_8
            ));
            byte[] response = "{\"id\":\"roadmap-1\"}"
                    .getBytes(StandardCharsets.UTF_8);
            exchange.getResponseHeaders().set(
                    "Content-Type",
                    MediaType.APPLICATION_JSON_VALUE
            );
            exchange.sendResponseHeaders(200, response.length);
            exchange.getResponseBody().write(response);
            exchange.close();
        });
        server.start();

        try {
            RestClient client = RestClient.builder()
                    .baseUrl("http://127.0.0.1:" + server.getAddress().getPort())
                    .requestFactory(new SimpleClientHttpRequestFactory())
                    .build();
            AiLearningService service = new AiLearningService(client);

            service.forward(
                    HttpMethod.POST,
                    "/roadmaps",
                    42L,
                    Map.of("goal", "Learn Java")
            );

            assertTrue(receivedBody.get().contains("\"goal\":\"Learn Java\""));
            assertTrue(receivedBody.get().contains("\"student_id\":\"42\""));
        } finally {
            server.stop(0);
        }
    }
}
