
# AdmitFlow - Database Design

**Database:** PostgreSQL  
**Project:** Diploma Admissions Management System  
**Version:** 1.0 Draft

## 1. Database Overview

The database stores information about institutions, students,
applications, documents, eligibility, merit lists and seat allotments.

Each institution's records must remain isolated from other institutions.

## 2. Proposed Database Tables

### 2.1 institutions
- id (PK)
- name
- address
- contact_email

### 2.2 users
- id (PK)
- institution_id (FK)
- full_name
- email
- password_hash
- role
- created_at

### 2.3 students
- id (PK)
- user_id (FK)
- application_profile_number
- date_of_birth
- phone
- address

### 2.4 applications
- id (PK)
- student_id (FK)
- institution_id (FK)
- admission_type_id (FK)
- category_id (FK)
- course_id (FK)
- application_status
- submitted_at

### 2.5 admission_types
- id (PK)
- name
- description

Examples:
- First-Year
- Lateral-Entry

### 2.6 documents
- id (PK)
- application_id (FK)
- document_type
- file_path
- uploaded_at

### 2.7 document_verifications
- id (PK)
- document_id (FK)
- verified_by (FK)
- verification_status
- remarks
- verified_at

### 2.8 eligibility_results
- id (PK)
- application_id (FK)
- eligibility_status
- calculated_at
- remarks

### 2.9 courses
- id (PK)
- institution_id (FK)
- course_name
- course_code

### 2.10 categories
- id (PK)
- category_name

GEN and OPEN must remain separate categories.

### 2.11 seat_matrices
- id (PK)
- institution_id (FK)
- course_id (FK)
- category_id (FK)
- admission_type_id (FK)
- total_seats

### 2.12 merit_lists
- id (PK)
- institution_id (FK)
- admission_type_id (FK)
- academic_year
- status

### 2.13 merit_entries
- id (PK)
- merit_list_id (FK)
- application_id (FK)
- merit_score
- rank

### 2.14 allotment_rounds
- id (PK)
- institution_id (FK)
- round_number
- approval_status
- approved_by (FK)

### 2.15 allotments
- id (PK)
- round_id (FK)
- application_id (FK)
- seat_matrix_id (FK)
- allotment_status

### 2.16 audit_logs
- id (PK)
- user_id (FK)
- action
- entity_type
- entity_id
- created_at

## 3. Relationships

- One institution can have many users.
- One institution can have many courses.
- One student can have multiple applications, subject to admission rules.
- One application can have multiple documents.
- One document can have verification records.
- One application can have eligibility results.
- One merit list contains multiple merit entries.
- One allotment round contains multiple allotments.
- Each allotment refers to an application and a seat matrix.

## 4. Database Constraints

- Primary keys for all tables.
- Foreign keys for relationships.
- Unique email for user accounts within the required scope.
- Unique application number.
- Required fields cannot be NULL.
- Validate admission type and category.
- Enforce institution-level data isolation.
- Prevent duplicate seat allotments.

## 5. Security

- Store password hashes, never plain-text passwords.
- Restrict access to student records.
- Validate uploaded files.
- Keep student documents in protected storage.
- Maintain audit logs for administrative activities.

## 6. Important Note

This is the initial logical database design.
Final columns, data types, constraints and relationships
must be validated against the BRD and client approval.
