package com.aduagent.LearningPlatform.ai.service;

import org.junit.jupiter.api.Test;
import org.springframework.http.HttpStatus;
import org.springframework.http.HttpMethod;
import org.springframework.http.MediaType;
import org.springframework.test.web.client.MockRestServiceServer;
import org.springframework.web.client.RestClient;
import org.springframework.web.server.ResponseStatusException;
import tools.jackson.databind.json.JsonMapper;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.springframework.test.web.client.match.MockRestRequestMatchers.content;
import static org.springframework.test.web.client.match.MockRestRequestMatchers.method;
import static org.springframework.test.web.client.match.MockRestRequestMatchers.requestTo;
import static org.springframework.test.web.client.response.MockRestResponseCreators.withServerError;
import static org.springframework.test.web.client.response.MockRestResponseCreators.withSuccess;

class AiChatServiceTests {

    @Test
    void forwardsChatMessageToAiServiceAndReturnsItsResponse() {
        RestClient.Builder builder = RestClient.builder();
        MockRestServiceServer server = MockRestServiceServer.bindTo(builder).build();
        AiChatService service = new AiChatService(
                builder.baseUrl("http://localhost:8000").build(),
                JsonMapper.builder().build()
        );

        server.expect(requestTo("http://localhost:8000/api/chat"))
                .andExpect(method(HttpMethod.POST))
                .andExpect(content().contentTypeCompatibleWith(MediaType.APPLICATION_JSON))
                .andExpect(content().json(
                        "{\"message\":\"Explain stacks\",\"student_id\":\"42\",\"conversation_id\":\"chat-1\"}"
                ))
                .andRespond(withSuccess(
                        "{\"answer\":\"A stack is a LIFO data structure.\"}",
                        MediaType.APPLICATION_JSON
                ));

        assertEquals(
                "A stack is a LIFO data structure.",
                service.chat("Explain stacks", 42L, "chat-1").get("answer")
        );
        server.verify();
    }

    @Test
    void forwardsLessonModeToAiService() {
        RestClient.Builder builder = RestClient.builder();
        MockRestServiceServer server = MockRestServiceServer.bindTo(builder).build();
        AiChatService service = new AiChatService(
                builder.baseUrl("http://localhost:8000").build(),
                JsonMapper.builder().build()
        );

        server.expect(requestTo("http://localhost:8000/api/chat"))
                .andExpect(method(HttpMethod.POST))
                .andExpect(content().json(
                        "{\"message\":\"Teach Java variables\",\"student_id\":\"42\",\"mode\":\"lesson\"}"
                ))
                .andRespond(withSuccess(
                        "{\"answer\":\"Lesson generated.\"}",
                        MediaType.APPLICATION_JSON
                ));

        assertEquals(
                "Lesson generated.",
                service.chat("Teach Java variables", 42L, null, "lesson").get("answer")
        );
        server.verify();
    }

    @Test
    void reportsAiServiceFailuresAsBadGateway() {
        RestClient.Builder builder = RestClient.builder();
        MockRestServiceServer server = MockRestServiceServer.bindTo(builder).build();
        AiChatService service = new AiChatService(
                builder.baseUrl("http://localhost:8000").build(),
                JsonMapper.builder().build()
        );

        server.expect(requestTo("http://localhost:8000/api/chat"))
                .andExpect(method(HttpMethod.POST))
                .andRespond(withServerError());

        ResponseStatusException exception = assertThrows(
                ResponseStatusException.class,
                () -> service.chat("Explain stacks", 42L, null)
        );

        assertEquals(HttpStatus.BAD_GATEWAY, exception.getStatusCode());
        assertEquals("AI service returned HTTP 500.", exception.getReason());
        server.verify();
    }
}
