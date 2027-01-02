
package com.admitflow.admit_flow.serviceimpl;

import com.admitflow.admit_flow.dto.ApplicationDocumentResponse;
import com.admitflow.admit_flow.entity.Application;
import com.admitflow.admit_flow.entity.ApplicationDocument;
import com.admitflow.admit_flow.repository.ApplicationDocumentRepository;
import com.admitflow.admit_flow.repository.ApplicationRepository;
import com.admitflow.admit_flow.service.ApplicationDocumentService;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.web.server.ResponseStatusException;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

@Service
public class ApplicationDocumentServiceImpl
        implements ApplicationDocumentService {

    private static final long MAX_FILE_SIZE = 2 * 1024 * 1024;

    private static final List<String> ALLOWED_TYPES = List.of(
            "application/pdf",
            "image/jpeg",
            "image/png"
    );

    private final ApplicationDocumentRepository documentRepository;
    private final ApplicationRepository applicationRepository;

    @Value("${app.document.upload-dir:uploads/documents}")
    private String uploadDirectory;

    public ApplicationDocumentServiceImpl(
            ApplicationDocumentRepository documentRepository,
            ApplicationRepository applicationRepository
    ) {
        this.documentRepository = documentRepository;
        this.applicationRepository = applicationRepository;
    }

    // Upload Document
    @Override
    public ApplicationDocumentResponse uploadDocument(
            Long applicationId,
            MultipartFile file
    ) {
        if (file == null || file.isEmpty()) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Please select a document."
            );
        }

        if (file.getSize() > MAX_FILE_SIZE) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Document size must not exceed 2 MB."
            );
        }

        String contentType = file.getContentType();

        if (contentType == null || !ALLOWED_TYPES.contains(contentType)) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Only PDF, JPG, JPEG and PNG files are allowed."
            );
        }

        Application application = applicationRepository.findById(applicationId)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Application not found."
                ));

        String originalFileName = Paths.get(file.getOriginalFilename())
                .getFileName()
                .toString();

        String storedFileName = UUID.randomUUID().toString();

        try {
            Path uploadPath = Paths.get(uploadDirectory)
                    .toAbsolutePath()
                    .normalize();

            Files.createDirectories(uploadPath);

            Path targetPath = uploadPath.resolve(storedFileName).normalize();

            if (!targetPath.startsWith(uploadPath)) {
                throw new ResponseStatusException(
                        HttpStatus.BAD_REQUEST,
                        "Invalid file path."
                );
            }

            Files.copy(
                    file.getInputStream(),
                    targetPath,
                    StandardCopyOption.REPLACE_EXISTING
            );

            ApplicationDocument document = new ApplicationDocument();

            document.setApplicationId(application.getId());
            document.setOriginalFileName(originalFileName);
            document.setStoredFileName(storedFileName);
            document.setFilePath(targetPath.toString());
            document.setContentType(contentType);
            document.setFileSize(file.getSize());
            document.setVerificationStatus("PENDING");

            ApplicationDocument savedDocument =
                    documentRepository.save(document);

            return mapToResponse(savedDocument);

        } catch (IOException exception) {
            throw new ResponseStatusException(
                    HttpStatus.INTERNAL_SERVER_ERROR,
                    "Unable to upload document."
            );
        }
    }

    // Get All Documents of an Application
    @Override
    public List<ApplicationDocumentResponse> getDocumentsByApplicationId(
            Long applicationId
    ) {
        if (!applicationRepository.existsById(applicationId)) {
            throw new ResponseStatusException(
                    HttpStatus.NOT_FOUND,
                    "Application not found."
            );
        }

        return documentRepository.findByApplicationId(applicationId)
                .stream()
                .map(this::mapToResponse)
                .toList();
    }

    // Verify Document
    @Override
    public ApplicationDocumentResponse verifyDocument(
            Long applicationId,
            Long documentId
    ) {
        ApplicationDocument document = documentRepository
                .findByIdAndApplicationId(documentId, applicationId)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Document not found."
                ));

        document.setVerificationStatus("VERIFIED");
        document.setRejectionReason(null);
        document.setVerifiedAt(LocalDateTime.now());

        ApplicationDocument savedDocument =
                documentRepository.save(document);

        return mapToResponse(savedDocument);
    }

    // Reject Document
    @Override
    public ApplicationDocumentResponse rejectDocument(
            Long applicationId,
            Long documentId,
            String rejectionReason
    ) {
        if (rejectionReason == null || rejectionReason.isBlank()) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Rejection reason is required."
            );
        }

        if (rejectionReason.trim().length() > 500) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Rejection reason cannot exceed 500 characters."
            );
        }

        ApplicationDocument document = documentRepository
                .findByIdAndApplicationId(documentId, applicationId)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Document not found."
                ));

        document.setVerificationStatus("REJECTED");
        document.setRejectionReason(rejectionReason.trim());
        document.setVerifiedAt(LocalDateTime.now());

        ApplicationDocument savedDocument =
                documentRepository.save(document);

        return mapToResponse(savedDocument);
    }

    // Convert Entity to Response DTO
    private ApplicationDocumentResponse mapToResponse(
            ApplicationDocument document
    ) {
        ApplicationDocumentResponse response =
                new ApplicationDocumentResponse();

        response.setId(document.getId());
        response.setApplicationId(document.getApplicationId());
        response.setOriginalFileName(document.getOriginalFileName());
        response.setContentType(document.getContentType());
        response.setFileSize(document.getFileSize());
        response.setVerificationStatus(document.getVerificationStatus());
        response.setRejectionReason(document.getRejectionReason());
        response.setUploadedAt(document.getUploadedAt());
        response.setVerifiedAt(document.getVerifiedAt());

        return response;
    }
}
