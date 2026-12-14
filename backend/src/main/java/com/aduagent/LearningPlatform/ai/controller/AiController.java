package com.aduagent.LearningPlatform.ai.controller;

import com.aduagent.LearningPlatform.ai.dto.AiChatRequest;
import com.aduagent.LearningPlatform.ai.service.AiChatService;
import com.aduagent.LearningPlatform.user.entity.User;
import com.aduagent.LearningPlatform.user.repo.UserRepository;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

import java.util.Map;
import java.util.Objects;

@RestController
@RequestMapping("/api/ai")
@RequiredArgsConstructor
public class AiController {

    private final AiChatService aiChatService;
    private final UserRepository userRepository;

    @PostMapping("/chat")
    public Map<String, Object> chat(
            @Valid @RequestBody AiChatRequest request,
            Authentication authentication
    ) {
        User user = userRepository.findByEmail(authentication.getName())
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.UNAUTHORIZED,
                        "Authenticated user was not found."
                ));
        return aiChatService.chat(
                request.message(),
                user.getId(),
                request.conversationId(),
                request.mode()
        );
    }

    @ExceptionHandler(ResponseStatusException.class)
    public ResponseEntity<Map<String, String>> handleAiServiceError(
            ResponseStatusException exception
    ) {
        return ResponseEntity.status(exception.getStatusCode())
                .body(Map.of(
                        "message",
                        Objects.requireNonNullElse(
                                exception.getReason(),
                                "AI service request failed."
                        )
                ));
    }
}
