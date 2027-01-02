package com.admitflow.admit_flow.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@RestController
@RequestMapping("/api/v1/staff")
public class StaffAuthController {

    @GetMapping("/auth-check")
    public Map<String, String> checkStaffAuthentication() {
        return Map.of(
                "message",
                "Staff authentication successful."
        );
    }
}