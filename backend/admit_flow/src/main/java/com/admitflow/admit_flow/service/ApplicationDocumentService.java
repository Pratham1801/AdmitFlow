
package com.admitflow.admit_flow.service;

import com.admitflow.admit_flow.dto.ApplicationDocumentResponse;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

public interface ApplicationDocumentService {

    ApplicationDocumentResponse uploadDocument(
            Long applicationId,
            MultipartFile file
    );

    List<ApplicationDocumentResponse> getDocumentsByApplicationId(
            Long applicationId
    );

    ApplicationDocumentResponse verifyDocument(
            Long applicationId,
            Long documentId
    );

    ApplicationDocumentResponse rejectDocument(
            Long applicationId,
            Long documentId,
            String rejectionReason
    );
}
