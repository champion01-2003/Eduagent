package com.aduagent.LearningPlatform.auth.service;

import com.aduagent.LearningPlatform.auth.dto.AuthResponse;
import com.aduagent.LearningPlatform.auth.dto.LoginRequestDto;
import com.aduagent.LearningPlatform.auth.dto.RegisterRequest;
import com.aduagent.LearningPlatform.auth.dto.RegisterResponse;
import com.aduagent.LearningPlatform.enums.Role;
import com.aduagent.LearningPlatform.security.JwtService;
import com.aduagent.LearningPlatform.user.entity.User;
import com.aduagent.LearningPlatform.user.repo.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final AuthenticationManager authenticationManager;
    private final JwtService jwtService;

    public RegisterResponse register(RegisterRequest request){
        if(userRepository.existsByEmail(request.getEmail())){
            throw new RuntimeException("Email already exists");
        }
        User user = User.builder()
                .name(request.getName())
                .email(request.getEmail())
                .role(Role.STUDENT)
                .password(passwordEncoder.encode(request.getPassword()))
                .build();
        User saveUser = userRepository.save(user);
        return RegisterResponse.builder()
                .id(saveUser.getId())
                .email(saveUser.getEmail())
                .name(saveUser.getName())
                .role(saveUser.getRole())
                .build();
    }
    public AuthResponse login(LoginRequestDto request) {

        authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(
                        request.getEmail(),
                        request.getPassword()
                )
        );

        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() ->
                        new RuntimeException("User not found")
                );

        String token = jwtService.generateToken(user);

        return AuthResponse.builder()
                .token(token)
                .tokenType("Bearer")
                .userId(user.getId())
                .name(user.getName())
                .email(user.getEmail())
                .role(user.getRole().name())
                .build();
    }
}
