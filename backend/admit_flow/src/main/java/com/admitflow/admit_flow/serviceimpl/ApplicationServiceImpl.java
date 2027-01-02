
package com.admitflow.admit_flow.serviceimpl;

import com.admitflow.admit_flow.dto.ApplicationRequest;
import com.admitflow.admit_flow.dto.ApplicationResponse;
import com.admitflow.admit_flow.entity.Application;
import com.admitflow.admit_flow.repository.ApplicationRepository;
import com.admitflow.admit_flow.service.ApplicationService;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.UUID;

@Service
@Transactional
public class ApplicationServiceImpl implements ApplicationService {

    private final ApplicationRepository applicationRepository;

    public ApplicationServiceImpl(ApplicationRepository applicationRepository) {
        this.applicationRepository = applicationRepository;
    }

    @Override
    public ApplicationResponse submitApplication(ApplicationRequest request) {

        String route = request.getAdmissionRoute();

        if (!"FIRST_YEAR".equals(route) && !"LATERAL_ENTRY".equals(route)) {
            throw new IllegalArgumentException("Invalid admission route");
        }

        Application application = new Application();

        String applicationNumber =
                "AF-" + UUID.randomUUID().toString()
                        .substring(0, 8).toUpperCase();

        application.setApplicationNumber(applicationNumber);
        application.setAdmissionRoute(route);

        application.setFirstName(request.getFirstName());
        application.setMiddleName(request.getMiddleName());
        application.setLastName(request.getLastName());

        application.setDateOfBirth(request.getDateOfBirth());
        application.setGender(request.getGender());

        application.setEmail(request.getEmail());
        application.setMobileNumber(request.getMobileNumber());

        application.setAddress(request.getAddress());
        application.setCity(request.getCity());
        application.setState(request.getState());
        application.setPincode(request.getPincode());

        application.setQualifyingExam(request.getQualifyingExam());
        application.setQualifyingMarks(request.getQualifyingMarks());
        application.setSscMathsMarks(request.getSscMathsMarks());

        application.setApplicationStatus("SUBMITTED");

        Application savedApplication =
                applicationRepository.save(application);

        return new ApplicationResponse(
                savedApplication.getId(),
                savedApplication.getApplicationNumber(),
                savedApplication.getAdmissionRoute(),
                savedApplication.getApplicationStatus(),
                savedApplication.getCreatedAt()
        );
    }
}
