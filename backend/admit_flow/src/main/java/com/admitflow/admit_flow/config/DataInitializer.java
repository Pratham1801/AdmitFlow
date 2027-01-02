package com.admitflow.admit_flow.config;

import com.admitflow.admit_flow.entity.User;
import com.admitflow.admit_flow.entity.Institution;
import com.admitflow.admit_flow.repository.UserRepository;
import com.admitflow.admit_flow.repository.InstitutionRepository;

import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

@Configuration
public class DataInitializer {


    @Bean
    CommandLineRunner createStaffAccounts(
            UserRepository userRepository,
            InstitutionRepository institutionRepository,
            PasswordEncoder passwordEncoder) {

        return args -> {
            createStaff(userRepository, institutionRepository,
                    passwordEncoder, "DIP001", "dip_staff");

            createStaff(userRepository, institutionRepository,
                    passwordEncoder, "ABC002", "abc_staff");
        };
    }


    
    private void createStaff(
            UserRepository userRepository,
            InstitutionRepository institutionRepository,
            PasswordEncoder passwordEncoder,
            String institutionCode,
            String username) {

        if (userRepository.existsByUsername(username)) {
            System.out.println(username + " already exists");
            return;
        }

        Institution institution = institutionRepository.findAll()
                .stream()
                .filter(i -> i.getCode().equals(institutionCode))
                .findFirst()
                .orElseThrow(() ->
                        new RuntimeException("Institution not found: " + institutionCode));

        User user = new User();
        user.setUsername(username);
        user.setPasswordHash(passwordEncoder.encode("Temp@12345"));
        user.setRole("STAFF");
        user.setInstitution(institution);

        userRepository.save(user);

        System.out.println("Created staff: " + username);
    }
}