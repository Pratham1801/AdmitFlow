
package com.admitflow.admit_flow.controller;

import com.admitflow.admit_flow.dto.ApplicationRequest;
import com.admitflow.admit_flow.dto.ApplicationResponse;
import com.admitflow.admit_flow.service.ApplicationService;

import jakarta.validation.Valid;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/applications")
public class ApplicationController {

    private final ApplicationService applicationService;

    public ApplicationController(ApplicationService applicationService) {
        this.applicationService = applicationService;
    }

    @PostMapping
    public ResponseEntity<ApplicationResponse> createApplication(
            @Valid @RequestBody ApplicationRequest request) {

        ApplicationResponse response =
                applicationService.submitApplication(request);

        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }
}
