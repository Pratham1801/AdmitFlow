
CREATE TABLE application_documents (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,

    application_id BIGINT NOT NULL,

    original_file_name VARCHAR(255) NOT NULL,
    stored_file_name VARCHAR(255) NOT NULL UNIQUE,
    file_path VARCHAR(500) NOT NULL,

    content_type VARCHAR(100) NOT NULL,
    file_size BIGINT NOT NULL,

    verification_status VARCHAR(20) NOT NULL DEFAULT 'PENDING',
    rejection_reason VARCHAR(500),

    uploaded_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    verified_at TIMESTAMP NULL,

    CONSTRAINT fk_document_application
        FOREIGN KEY (application_id)
        REFERENCES applications(id),

    CONSTRAINT chk_document_file_size
        CHECK (file_size > 0 AND file_size <= 2097152),

    CONSTRAINT chk_document_status
        CHECK (verification_status IN ('PENDING', 'VERIFIED', 'REJECTED')),

    CONSTRAINT chk_rejection_reason
        CHECK (
            verification_status != 'REJECTED'
            OR rejection_reason IS NOT NULL
        )
);
