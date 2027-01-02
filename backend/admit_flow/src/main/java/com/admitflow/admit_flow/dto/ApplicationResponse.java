
package com.admitflow.admit_flow.dto;

import java.time.LocalDateTime;

public class ApplicationResponse {

    private String applicationNumber;
    private String admissionRoute;
    private String applicationStatus;
    private LocalDateTime createdAt;
    private Long applicationId;

    public ApplicationResponse() {
    }

    public ApplicationResponse(
            Long applicationId,
            String applicationNumber,
            String admissionRoute,
            String applicationStatus,
            LocalDateTime createdAt) {

        this.applicationId = applicationId;
        this.applicationNumber = applicationNumber;
        this.admissionRoute = admissionRoute;
        this.applicationStatus = applicationStatus;
        this.createdAt = createdAt;
    }

    public String getApplicationNumber() {
        return applicationNumber;
    }

    public void setApplicationNumber(String applicationNumber) {
        this.applicationNumber = applicationNumber;
    }

    public String getAdmissionRoute() {
        return admissionRoute;
    }

    public void setAdmissionRoute(String admissionRoute) {
        this.admissionRoute = admissionRoute;
    }

    public String getApplicationStatus() {
        return applicationStatus;
    }

    public void setApplicationStatus(String applicationStatus) {
        this.applicationStatus = applicationStatus;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }

    public Long getApplicationId() { return applicationId; }

    public void setApplicationId(Long applicationId) {
        this.applicationId = applicationId;
    }
}
