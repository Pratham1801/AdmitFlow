
package com.admitflow.admit_flow.controller;

import com.admitflow.admit_flow.dto.ApplicationDocumentResponse;
import com.admitflow.admit_flow.service.ApplicationDocumentService;

import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/v1/applications")
public class ApplicationDocumentController {

    private final ApplicationDocumentService documentService;

    public ApplicationDocumentController(
            ApplicationDocumentService documentService
    ) {
        this.documentService = documentService;
    }

    // Upload Document
    @PostMapping(
            value = "/{applicationId}/documents",
            consumes = MediaType.MULTIPART_FORM_DATA_VALUE
    )
    @ResponseStatus(HttpStatus.CREATED)
    public ApplicationDocumentResponse uploadDocument(
            @PathVariable Long applicationId,
            @RequestParam("file") MultipartFile file
    ) {
        return documentService.uploadDocument(applicationId, file);
    }

    // Get Application Documents
    @GetMapping("/{applicationId}/documents")
    public List<ApplicationDocumentResponse> getDocuments(
            @PathVariable Long applicationId
    ) {
        return documentService.getDocumentsByApplicationId(applicationId);
    }

    // Verify Document
    @PutMapping("/{applicationId}/documents/{documentId}/verify")
    public ApplicationDocumentResponse verifyDocument(
            @PathVariable Long applicationId,
            @PathVariable Long documentId
    ) {
        return documentService.verifyDocument(
                applicationId,
                documentId
        );
    }

    // Reject Document
    @PutMapping("/{applicationId}/documents/{documentId}/reject")
    public ApplicationDocumentResponse rejectDocument(
            @PathVariable Long applicationId,
            @PathVariable Long documentId,
            @RequestBody Map<String, String> request
    ) {
        String rejectionReason = request.get("rejectionReason");

        return documentService.rejectDocument(
                applicationId,
                documentId,
                rejectionReason
        );
    }
}
