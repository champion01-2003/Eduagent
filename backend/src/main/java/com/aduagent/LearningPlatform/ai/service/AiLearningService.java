package com.aduagent.LearningPlatform.ai.service;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.core.ParameterizedTypeReference;
import org.springframework.http.HttpMethod;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Service;
import org.springframework.http.client.SimpleClientHttpRequestFactory;
import org.springframework.web.client.ResourceAccessException;
import org.springframework.web.client.RestClient;
import org.springframework.web.client.RestClientResponseException;
import org.springframework.web.server.ResponseStatusException;

import java.util.HashMap;
import java.util.Map;

import static org.springframework.http.HttpStatus.BAD_GATEWAY;
import static org.springframework.http.HttpStatus.BAD_REQUEST;

@Service
public class AiLearningService {

    private static final String API_PREFIX = "/api/learning";

    private final RestClient restClient;

    @Autowired
    public AiLearningService(@Value("${ai.service.base-url}") String baseUrl) {
        this(
                RestClient.builder()
                        .baseUrl(baseUrl)
                        .requestFactory(new SimpleClientHttpRequestFactory())
                        .build()
        );
    }

    AiLearningService(RestClient restClient) {
        this.restClient = restClient;
    }

    public Object forward(
            HttpMethod method,
            String path,
            Long learnerId,
            Map<String, Object> body
    ) {
        try {
            RestClient.ResponseSpec response;
            if (body == null) {
                response = restClient.method(method)
                        .uri(uriBuilder -> uriBuilder
                                .path(API_PREFIX + path)
                                .queryParam("student_id", learnerId.toString())
                                .build())
                        .retrieve();
            } else {
                Map<String, Object> authenticatedBody = new HashMap<>(body);
                authenticatedBody.put("student_id", learnerId.toString());
                response = restClient.method(method)
                        .uri(API_PREFIX + path)
                        .contentType(MediaType.APPLICATION_JSON)
                        .body(authenticatedBody)
                        .retrieve();
            }

            Object result = response.body(new ParameterizedTypeReference<>() {});
            if (result == null) {
                throw new ResponseStatusException(
                        BAD_GATEWAY,
                        "AI learning service returned an empty response."
                );
            }
            return result;
        } catch (RestClientResponseException exception) {
            throw new ResponseStatusException(
                    exception.getStatusCode().is4xxClientError()
                            ? BAD_REQUEST
                            : BAD_GATEWAY,
                    "AI learning service returned HTTP "
                            + exception.getStatusCode().value() + ".",
                    exception
            );
        } catch (ResourceAccessException exception) {
            throw new ResponseStatusException(
                    BAD_GATEWAY,
                    "AI learning service is unavailable.",
                    exception
            );
        }
    }
}
