package com.aduagent.LearningPlatform.ai.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

public record AiChatRequest(
        @NotBlank
        @Size(max = 4000)
        String message,
        @Size(max = 128)
        @Pattern(regexp = "^[A-Za-z0-9._:-]*$")
        String conversationId,
        @Size(max = 32)
        @Pattern(regexp = "^(auto|tutor|plan|code_review|assessment|lesson)$")
        String mode
) {
}
