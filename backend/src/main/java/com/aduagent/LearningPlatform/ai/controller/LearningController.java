package com.aduagent.LearningPlatform.ai.controller;

import com.aduagent.LearningPlatform.ai.service.AiLearningService;
import com.aduagent.LearningPlatform.user.entity.User;
import com.aduagent.LearningPlatform.user.repo.UserRepository;
import jakarta.servlet.http.HttpServletRequest;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpMethod;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

import java.util.Map;
import java.util.Objects;

@RestController
@RequestMapping("/api/learning")
@RequiredArgsConstructor
public class LearningController {

    private static final String API_PREFIX = "/api/learning";

    private final AiLearningService aiLearningService;
    private final UserRepository userRepository;

    @RequestMapping("/**")
    public Object forwardLearningRequest(
            HttpServletRequest request,
            Authentication authentication,
            @RequestBody(required = false) Map<String, Object> body
    ) {
        User user = userRepository.findByEmail(authentication.getName())
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.UNAUTHORIZED,
                        "Authenticated user was not found."
                ));
        String requestUri = request.getRequestURI();
        String path = requestUri.substring(API_PREFIX.length());
        if (path.isBlank()) {
            path = "/";
        }
        return aiLearningService.forward(
                HttpMethod.valueOf(request.getMethod()),
                path,
                user.getId(),
                body
        );
    }

    @ExceptionHandler(ResponseStatusException.class)
    public ResponseEntity<Map<String, String>> handleLearningServiceError(
            ResponseStatusException exception
    ) {
        return ResponseEntity.status(exception.getStatusCode())
                .body(Map.of(
                        "message",
                        Objects.requireNonNullElse(
                                exception.getReason(),
                                "Learning service request failed."
                        )
                ));
    }
}
