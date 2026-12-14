package com.aduagent.LearningPlatform.ai.service;

import tools.jackson.core.JacksonException;
import tools.jackson.databind.ObjectMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.ParameterizedTypeReference;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Service;
import org.springframework.http.client.SimpleClientHttpRequestFactory;
import org.springframework.web.client.ResourceAccessException;
import org.springframework.web.client.RestClient;
import org.springframework.web.client.RestClientResponseException;
import org.springframework.web.server.ResponseStatusException;

import java.util.Map;

@Service
public class AiChatService {

    private final RestClient restClient;
    private final ObjectMapper objectMapper;

    @Autowired
    public AiChatService(
            @Value("${ai.service.base-url}") String baseUrl,
            ObjectMapper objectMapper
    ) {
        this(
                RestClient.builder()
                        .baseUrl(baseUrl)
                        .requestFactory(new SimpleClientHttpRequestFactory())
                        .build(),
                objectMapper
        );
    }

    AiChatService(RestClient restClient, ObjectMapper objectMapper) {
        this.restClient = restClient;
        this.objectMapper = objectMapper;
    }

    public Map<String, Object> chat(
            String message,
            Long studentId,
            String conversationId
    ) {
        return chat(message, studentId, conversationId, null);
    }

    public Map<String, Object> chat(
            String message,
            Long studentId,
            String conversationId,
            String mode
    ) {
        try {
            Map<String, Object> request = new java.util.HashMap<>();
            request.put("message", message);
            request.put("student_id", studentId.toString());
            if (mode != null && !mode.isBlank()) {
                request.put("mode", mode);
            }
            if (conversationId != null && !conversationId.isBlank()) {
                request.put("conversation_id", conversationId);
            }
            Map<String, Object> response = restClient.post()
                    .uri("/api/chat")
                    .contentType(MediaType.APPLICATION_JSON)
                    .body(objectMapper.writeValueAsString(request))
                    .retrieve()
                    .body(new ParameterizedTypeReference<>() {});
            if (response == null) {
                throw new ResponseStatusException(
                        HttpStatus.BAD_GATEWAY,
                        "AI service returned an empty response."
                );
            }
            return response;
        } catch (RestClientResponseException exception) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_GATEWAY,
                    "AI service returned HTTP " + exception.getStatusCode().value() + ".",
                    exception
            );
        } catch (JacksonException exception) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_GATEWAY,
                    "Could not serialize the AI request.",
                    exception
            );
        } catch (ResourceAccessException exception) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_GATEWAY,
                    "AI service is unavailable.",
                    exception
            );
        }
    }
}
