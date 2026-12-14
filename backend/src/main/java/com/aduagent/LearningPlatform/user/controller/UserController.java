package com.aduagent.LearningPlatform.user.controller;

import com.aduagent.LearningPlatform.user.dto.UserResponse;
import com.aduagent.LearningPlatform.user.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/users")
@RequiredArgsConstructor
public class UserController {
    private final UserService userService;

    @GetMapping("/me")
    public UserResponse getCurrentUser(
            Authentication authentication
    ) {

        String email = authentication.getName();

        return userService.getUserByEmail(email);
    }

}
