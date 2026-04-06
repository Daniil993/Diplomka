package com.ecoflow.service;

import com.ecoflow.dto.AuthenticationResponse;
import com.ecoflow.dto.LoginRequest;
import com.ecoflow.dto.RegistrationRequest;
import com.ecoflow.model.Role;
import com.ecoflow.model.User;
import com.ecoflow.repository.UserRepository;
import com.ecoflow.security.JwtService;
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
    private final JwtService jwtService;
    private final AuthenticationManager authenticationManager;

    public AuthenticationResponse register(RegistrationRequest request) {
        if (userRepository.findByEmail(request.getEmail()).isPresent()) {
            throw new RuntimeException("error.email.exists");
        }
        if (request.getName() == null || request.getName().isBlank()) {
            throw new RuntimeException("error.name.empty");
        }
        if (request.getPassword() == null || request.getPassword().length() < 8) {
            throw new RuntimeException("error.password.short");
        }

        var user = User.builder()
                .name(request.getName())
                .email(request.getEmail())
                .password(passwordEncoder.encode(request.getPassword()))
                .district(request.getDistrict())
                .role(request.getRole() != null ? request.getRole() : Role.USER)
                .ecoTokens(0)
                .build();
        userRepository.save(user);

        var jwtToken = jwtService.generateToken(user);
        return AuthenticationResponse.builder()
                .token(jwtToken)
                .build();
    }

    public AuthenticationResponse login(LoginRequest request) {
        authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(
                        request.getEmail(),
                        request.getPassword()
                )
        );
        var user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new RuntimeException("User not found"));
        var jwtToken = jwtService.generateToken(user);
        return AuthenticationResponse.builder()
                .token(jwtToken)
                .build();
    }
}
