package com.ecoflow.dto;

import com.ecoflow.model.Role;
import lombok.Data;

@Data
public class RegistrationRequest {
    private String name;
    private String email;
    private String password;
    private String district;
    private Role role;
}
