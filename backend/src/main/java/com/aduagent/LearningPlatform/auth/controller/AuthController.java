package com.aduagent.LearningPlatform.auth.controller;

import com.aduagent.LearningPlatform.auth.dto.AuthResponse;
import com.aduagent.LearningPlatform.auth.dto.LoginRequestDto;
import com.aduagent.LearningPlatform.auth.dto.RegisterRequest;
import com.aduagent.LearningPlatform.auth.dto.RegisterResponse;
import com.aduagent.LearningPlatform.auth.service.AuthService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class AuthController {

    private final AuthService authService;

    @PostMapping("/register")
    public ResponseEntity<RegisterResponse> register(
            @Valid @RequestBody RegisterRequest request
    ) {

        RegisterResponse response = authService.register(request);

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(response);
    }

    @PostMapping("/login")
    public ResponseEntity<AuthResponse> login(
            @Valid @RequestBody LoginRequestDto request
    ) {

        AuthResponse response = authService.login(request);

        return ResponseEntity.ok(response);
    }
}
