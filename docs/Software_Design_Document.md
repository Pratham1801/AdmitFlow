
# AdmitFlow
# Software Design Document (SDD)

**Project:** AdmitFlow – Diploma Admissions Management System  
**Client:** Deccan Institute of Polytechnic, Pune  
**Location:** Hadapsar, Pune, Maharashtra  
**Version:** 1.0 – Draft for Client Approval  
**Prepared by:** LogicVeda Internship Team  
**Date:** 27 December 2026  
**Status:** Pending Client Approval

---

# 1. Introduction

AdmitFlow is an online Diploma Admissions Management System designed to automate the admission process of Deccan Institute of Polytechnic.

The system will support two separate admission routes:

1. First-Year Diploma Admission
2. Lateral-Entry Diploma Admission

Students can submit applications, upload documents, check eligibility, view merit rankings, check seat allotment results and track application status.

College staff can verify applications, manage documents, prepare merit lists and conduct seat allotment.

# 2. Project Objectives

- Automate the diploma admission process.
- Provide online application facilities.
- Maintain separate admission routes and eligibility rules.
- Automate eligibility and merit calculations.
- Manage category-wise seat allocation.
- Provide transparent allotment results.
- Protect student information.
- Support multiple institutions without mixing their data.

# 3. Project Scope

## 3.1 Student Module

- Student registration and login.
- Profile management.
- First-Year application.
- Lateral-Entry application.
- Document uploading.
- Application status tracking.
- Merit list viewing.
- Seat allotment results.
- Seat acceptance.

## 3.2 College Administration Module

- Application management.
- Document verification.
- Eligibility verification.
- Merit list generation.
- Seat matrix management.
- Allotment round management.
- Principal approval.
- Admission reports.

# 4. Team Responsibility Distribution

Five owner areas are defined below. Each area must have one named student owner.

## Owner Area 1: Student Management

**Owner:** [Student Name 1]

Responsibilities:
- Registration and authentication.
- Student profile management.
- Personal information validation.

## Owner Area 2: Application Management

**Owner:** [Student Name 2]

Responsibilities:
- First-Year application.
- Lateral-Entry application.
- Application submission and tracking.

## Owner Area 3: Eligibility and Merit Management

**Owner:** [Student Name 3]

Responsibilities:
- Admission eligibility checking.
- Merit score calculation.
- Separate merit list generation.

## Owner Area 4: Document Management

**Owner:** [Student Name 4]

Responsibilities:
- Document uploading.
- Document verification.
- Approval and rejection tracking.

## Owner Area 5: Seat Allotment and Administration

**Owner:** [Student Name 5]

Responsibilities:
- Seat matrix management.
- Merit-based seat allotment.
- Admission rounds.
- Principal approval and reports.

# 5. Technology Stack

| Technology | Purpose |
|---|---|
| Java 21 | Backend programming |
| Spring Boot 3 | Backend framework |
| React 18 | Frontend framework |
| TypeScript | Frontend programming |
| PostgreSQL | Relational database |
| Docker | Containerization |
| GitHub | Version control |
| JUnit 5 | Backend testing |
| Render | Deployment |

# 6. System Architecture

The system follows a three-layer architecture.

## 6.1 Presentation Layer

React 18 and TypeScript provide the user interface for students, staff and administrators.

## 6.2 Application Layer

Spring Boot handles:
- Authentication and authorization.
- Application processing.
- Eligibility checking.
- Merit calculations.
- Document verification.
- Seat allotment.

## 6.3 Database Layer

PostgreSQL stores student, application, document, merit, seat and allotment information.

Communication between frontend and backend takes place through REST APIs.

# 7. Database Design

The proposed database contains the following entities.

| Table | Purpose |
|---|---|
| institutions | College/institution information |
| users | Login and account details |
| students | Student profiles |
| admission_types | First-Year and Lateral-Entry |
| applications | Admission applications |
| documents | Uploaded documents |
| document_verifications | Verification records |
| eligibility_results | Eligibility outcomes |
| courses | Diploma courses |
| branches | Course branches |
| categories | Admission categories |
| seat_matrices | Category-wise seat availability |
| merit_lists | Separate merit lists |
| merit_entries | Individual student rankings |
| allotment_rounds | Admission rounds |
| allotments | Seat allotment results |
| seat_acceptances | Student acceptance records |
| audit_logs | Important system activities |

## 7.1 Database Relationships

- One institution can have multiple users and courses.
- One student can submit applications according to the permitted admission rules.
- One application can have multiple documents.
- One application has eligibility evaluation records.
- Merit lists contain multiple ranked applications.
- One allotment round can generate multiple allotment records.
- Seat allotments are associated with applications and seat matrices.

All institution-owned records must be scoped to the appropriate institution.

# 8. Admission Rules

## 8.1 First-Year Admission

- First-Year and Lateral-Entry follow separate eligibility processes.
- SSC Mathematics marks must be 35 or more.
- Applicants must satisfy the remaining eligibility requirements specified in the BRD.

## 8.2 Lateral-Entry Admission

- Eligible HSC Science applicants can apply.
- Eligible two-year ITI applicants can apply.
- One-year ITI applicants are not eligible.
- ITI and HSC seats follow the specified allocation process.

## 8.3 Category Rules

- GEN and OPEN are separate categories.
- Out-of-state applicants are considered under OPEN only.

## 8.4 Marks Conversion

For marks obtained out of 500:

Percentage = Marks Obtained / 5

Example:

400 / 5 = 80%

The exact merit calculation must follow the approved admission rules.

# 9. Merit List Management

- Generate separate merit lists for First-Year and Lateral-Entry.
- Apply the relevant admission eligibility rules.
- Calculate merit using approved formulas.
- Apply approved tie-breaking rules.
- Allow authorized staff to review merit lists.
- Record changes for auditing.

# 10. Seat Allotment Approach

The system will follow a merit-based seat allotment approach.

1. Prepare eligible application records.
2. Generate separate merit lists.
3. Load approved seat availability.
4. Consider category and course preferences.
5. Apply the applicable seat reservation rules.
6. Generate allotment results.
7. Submit results to the Principal for approval.
8. Publish approved results.
9. Allow students to view and accept allotments.

## 10.1 Lateral-Entry Seat Distribution

The client specifies the following provisional allocation:

- 70% seats for HSC.
- 30% seats for ITI.

Unused seats will be transferred according to the client's stated transfer assumption, ITI to HSC only.

# 11. Document Management

The system will support document uploading and verification.

Proposed document requirements include:
- SSC marksheet.
- HSC marksheet.
- ITI marksheet, where applicable.
- Leaving certificate.
- Other documents specified by the approved admission process.

Staff can approve or reject documents with recorded reasons.

The provisional allotment letter will contain:
- Application number.
- Student name.
- Admission route.
- Course.
- Required original documents and copies.
- Coordinator and Principal signature fields.

# 12. Security Approach

- Secure authentication.
- Role-based access control.
- Password hashing.
- Institution-level data isolation.
- Input validation.
- Secure document upload.
- Restrict access to confidential student information.
- Audit logs for important actions.
- Protect credentials using environment variables.
- HTTPS for deployed environments.
- Regular database backups.

# 13. User Roles

## Student
Can manage their profile, submit applications, upload documents and view results.

## Admission Staff
Can review applications and verify documents.

## Merit Administrator
Can manage merit lists and approved eligibility processes.

## Principal
Can review and approve allotment rounds.

## System Administrator
Can manage users, institutions and system configurations.

# 14. Proposed Backend API Modules

| Module | Example Endpoint |
|---|---|
| Authentication | /api/v1/auth/login |
| Applications | /api/v1/applications |
| Documents | /api/v1/applications/{id}/documents |
| Eligibility | /api/v1/eligibility |
| Merit | /api/v1/merit-lists |
| Seat Matrix | /api/v1/seat-matrix |
| Allotment | /api/v1/rounds |
| Reports | /api/v1/admin/reports |

These endpoints are initial proposals and require alignment with the approved API contract.

# 15. Frontend Screen Design

## Student Portal
- Login and Registration.
- Student Dashboard.
- Profile.
- Application Form.
- Document Upload.
- Eligibility Status.
- Merit List.
- Seat Allotment.
- Application Tracking.

## Administration Portal
- Admin Dashboard.
- Application Management.
- Document Verification.
- Eligibility Management.
- Merit List Management.
- Seat Matrix.
- Allotment Rounds.
- Principal Approval.
- Reports.

# 16. Admission Workflow

1. Student registers.
2. Student selects admission route.
3. Student fills the application.
4. Student uploads documents.
5. Staff verifies documents.
6. System checks eligibility.
7. System generates separate merit lists.
8. Staff prepares allotment.
9. Principal approves the allotment round.
10. Approved results are published.
11. Student views and accepts the allotment.

# 17. Assumptions and Pending Decisions

The following items require further confirmation:

- Mathematics marks usage for merit calculation.
- ITI-to-HSC seat transfer handling.
- Refund logic.
- Three blank rows in the previous-year format.
- Exact tie-breaking rules.
- Final document requirements.
- Final allotment round and seat acceptance rules.

Until confirmation, provisional assumptions must be recorded in the Decision Log.

# 18. Testing Strategy

- Unit testing using JUnit 5.
- API testing.
- Eligibility calculation testing.
- Merit calculation testing.
- Seat allotment testing.
- Document upload validation.
- Role-based access testing.
- Institution data isolation testing.

# 19. Deployment Strategy

- Containerized database using Docker.
- Backend deployment using Spring Boot.
- Frontend deployment using React.
- PostgreSQL database hosting.
- Render deployment, subject to client approval.

# 20. Approval

**Prepared by:** LogicVeda Internship Team

**Client:** Deccan Institute of Polytechnic, Pune

**Status:** Draft submitted for review and approval.

Client Representative: __________________

Signature: __________________

Date: __________________
