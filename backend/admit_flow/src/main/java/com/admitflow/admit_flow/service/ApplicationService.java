package com.admitflow.admit_flow.service;

import com.admitflow.admit_flow.dto.ApplicationRequest;
import com.admitflow.admit_flow.dto.ApplicationResponse;

public interface ApplicationService {

    ApplicationResponse submitApplication(ApplicationRequest request);

}