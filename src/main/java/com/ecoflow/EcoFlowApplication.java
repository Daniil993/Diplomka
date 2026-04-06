package com.ecoflow;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.data.jpa.repository.config.EnableJpaAuditing;

@SpringBootApplication
@EnableJpaAuditing // Enable JPA Auditing
public class EcoFlowApplication {

    public static void main(String[] args) {
        SpringApplication.run(EcoFlowApplication.class, args);
    }

}
