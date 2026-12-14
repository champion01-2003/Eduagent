package com.aduagent.LearningPlatform.auth.dto;

import com.aduagent.LearningPlatform.enums.Role;
import lombok.Builder;
import lombok.Getter;

@Getter
@Builder
public class RegisterResponse {

    private Long id;
    private String name;
    private String email;
    private Role role;
}
