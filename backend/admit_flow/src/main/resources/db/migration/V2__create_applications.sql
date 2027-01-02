CREATE TABLE applications (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    application_number VARCHAR(30) NOT NULL UNIQUE,
    admission_route VARCHAR(20) NOT NULL,

    first_name VARCHAR(100) NOT NULL,
    middle_name VARCHAR(100),
    last_name VARCHAR(100) NOT NULL,

    date_of_birth DATE NOT NULL,
    gender VARCHAR(20) NOT NULL,

    email VARCHAR(150) NOT NULL,
    mobile_number VARCHAR(15) NOT NULL,

    address TEXT NOT NULL,
    city VARCHAR(100) NOT NULL,
    state VARCHAR(100) NOT NULL,
    pincode VARCHAR(10) NOT NULL,

    qualifying_exam VARCHAR(50) NOT NULL,
    qualifying_marks DECIMAL(6,2),

    application_status VARCHAR(30) NOT NULL DEFAULT 'SUBMITTED',

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP,

    CONSTRAINT chk_admission_route
        CHECK (admission_route IN ('FIRST_YEAR', 'LATERAL_ENTRY'))
);