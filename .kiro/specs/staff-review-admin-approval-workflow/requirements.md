# Requirements Document

## Introduction

This document defines the requirements for a staff review and admin approval workflow system for the AtlassJobs platform. The system enables staff members to review and moderate candidate and company requests before they reach administrators for final approval. This two-tier approval process ensures content quality, prevents spam, and maintains platform integrity.

The workflow involves staff members reviewing submitted CVs and requests, categorizing them, filtering inappropriate content, and forwarding acceptable requests to administrators who can then approve, modify, or delete them.

## Glossary

- **Staff_Member**: A user with the "staff" role who reviews and moderates candidate CVs and company requests
- **Administrator**: A user with the "admin" role who performs final approval and management of requests
- **Candidate_Request**: A job application submission from a candidate that includes a CV and profile information
- **Company_Request**: A request submitted by a company (e.g., job posting, company profile update)
- **Request**: Generic term for either a Candidate_Request or Company_Request
- **Content_Moderation**: The process of reviewing content for spam, offensive images, or unacceptable material
- **Request_Status**: The current state of a Request (pending_staff_review, staff_approved, admin_approved, rejected, deleted)
- **Job_Category**: A classification category for requests based on job type or industry
- **Job_Offer**: A job posting in the system containing title, description, requirements, salary, location, and company information
- **Admin_Dashboard**: The administrative interface containing navigation and management tools
- **Interview_Date**: The scheduled date and time for a candidate interview
- **Session**: An authenticated user's active connection to the system
- **Test_Data**: Synthetic data used for development, testing, and demonstration purposes
- **Seeder**: A database utility that populates the database with Test_Data
- **Admin_Profile_Page**: A dedicated page displaying an Administrator's CV review history and selection decisions
- **CV_Submission**: A candidate's curriculum vitae submitted to an Administrator for review
- **Selection_Record**: A database record tracking an Administrator's approval decision for a candidate or company
- **Candidate**: A user with role "candidate" who submits job applications
- **Company**: An organization (entreprise) that posts job offers and can be approved by administrators

## Requirements

### Requirement 1: Staff Content Moderation

**User Story:** As a staff member, I want to review submitted CVs and requests for inappropriate content, so that I can maintain platform quality and prevent spam.

#### Acceptance Criteria

1. WHEN a Candidate_Request is submitted, THE System SHALL set Request_Status to "pending_staff_review"
2. WHEN a Company_Request is submitted, THE System SHALL set Request_Status to "pending_staff_review"
3. THE Staff_Member SHALL view all Requests with Request_Status "pending_staff_review"
4. THE Staff_Member SHALL view CV content, profile information, and attached documents for each Candidate_Request
5. THE Staff_Member SHALL view company information and request details for each Company_Request
6. WHEN reviewing content, THE Staff_Member SHALL identify offensive images, spam, or unacceptable content
7. FOR ALL reviewed Requests, THE Staff_Member SHALL either approve or delete the Request

### Requirement 2: Staff Request Deletion

**User Story:** As a staff member, I want to delete inappropriate requests, so that spam and offensive content does not reach administrators.

#### Acceptance Criteria

1. WHEN a Staff_Member identifies inappropriate content, THE System SHALL provide a delete action
2. WHEN a Staff_Member deletes a Request, THE System SHALL permanently remove the Request from the database
3. WHEN a Request is deleted, THE System SHALL remove associated files and attachments
4. WHEN a Request is deleted, THE System SHALL log the deletion action with Staff_Member identifier and timestamp
5. WHEN a Request is deleted, THE System SHALL remove it from the Staff_Member review queue

### Requirement 3: Staff Request Approval

**User Story:** As a staff member, I want to approve acceptable requests, so that they can be forwarded to administrators for final processing.

#### Acceptance Criteria

1. WHEN a Staff_Member approves a Request, THE System SHALL change Request_Status from "pending_staff_review" to "staff_approved"
2. WHEN Request_Status changes to "staff_approved", THE System SHALL add the Request to the Administrator review queue
3. WHEN a Staff_Member approves a Request, THE System SHALL record the Staff_Member identifier and approval timestamp
4. THE System SHALL prevent Requests with Request_Status "pending_staff_review" from appearing in the Administrator review queue
5. FOR ALL approved Requests, THE System SHALL maintain the original submission data and metadata

### Requirement 4: Staff Request Categorization

**User Story:** As a staff member, I want to categorize requests by job category, so that administrators can efficiently process requests by type.

#### Acceptance Criteria

1. WHEN a Staff_Member reviews a Candidate_Request, THE System SHALL display available Job_Category options
2. WHEN a Staff_Member reviews a Company_Request, THE System SHALL display available Job_Category options
3. THE Staff_Member SHALL assign exactly one Job_Category to each Request before approval
4. WHEN a Staff_Member approves a Request, THE System SHALL require Job_Category assignment
5. THE System SHALL store the assigned Job_Category with the Request metadata
6. WHEN an Administrator views Requests, THE System SHALL display the assigned Job_Category

### Requirement 5: Administrator Request Approval

**User Story:** As an administrator, I want to approve staff-reviewed requests, so that candidates and companies can proceed with the application process.

#### Acceptance Criteria

1. THE Administrator SHALL view all Requests with Request_Status "staff_approved"
2. WHEN an Administrator approves a Request, THE System SHALL change Request_Status from "staff_approved" to "admin_approved"
3. WHEN Request_Status changes to "admin_approved", THE System SHALL notify the request submitter
4. WHEN an Administrator approves a Request, THE System SHALL record the Administrator identifier and approval timestamp
5. THE System SHALL display Requests grouped by Job_Category in the Administrator review queue

### Requirement 6: Administrator Request Deletion

**User Story:** As an administrator, I want to delete requests, so that I can remove requests that should not proceed despite staff approval.

#### Acceptance Criteria

1. WHEN an Administrator views a Request, THE System SHALL provide a delete action
2. WHEN an Administrator deletes a Request, THE System SHALL permanently remove the Request from the database
3. WHEN a Request is deleted by an Administrator, THE System SHALL remove associated files and attachments
4. WHEN a Request is deleted by an Administrator, THE System SHALL log the deletion action with Administrator identifier and timestamp
5. WHEN an Administrator deletes a Request, THE System SHALL notify the request submitter

### Requirement 7: Administrator Interview Date Modification

**User Story:** As an administrator, I want to modify interview dates for candidate requests, so that I can reschedule interviews as needed.

#### Acceptance Criteria

1. WHEN an Administrator views a Candidate_Request with Request_Status "admin_approved", THE System SHALL display the current Interview_Date
2. THE Administrator SHALL modify the Interview_Date for any Candidate_Request
3. WHEN an Administrator modifies an Interview_Date, THE System SHALL validate that the new date is in the future
4. WHEN an Administrator saves a modified Interview_Date, THE System SHALL update the Interview_Date in the database
5. WHEN an Interview_Date is modified, THE System SHALL notify the candidate of the new Interview_Date
6. WHEN an Interview_Date is modified, THE System SHALL log the change with Administrator identifier and timestamp

### Requirement 8: Admin Dashboard Navigation

**User Story:** As an administrator, I want a dashboard with organized navigation, so that I can efficiently access different request types and management functions.

#### Acceptance Criteria

1. THE Admin_Dashboard SHALL display a navigation bar with three sections: Dashboard, Candidate_Requests, Company_Requests
2. WHEN an Administrator selects Dashboard, THE System SHALL display summary statistics and recent activity
3. WHEN an Administrator selects Candidate_Requests, THE System SHALL display all Candidate_Request items with Request_Status "staff_approved"
4. WHEN an Administrator selects Company_Requests, THE System SHALL display all Company_Request items with Request_Status "staff_approved"
5. THE Admin_Dashboard SHALL display the count of pending Requests for each section
6. THE Admin_Dashboard SHALL remain accessible only to users with role "admin"

### Requirement 9: Admin Job Offer Management

**User Story:** As an administrator, I want to manage job offers with admin-specific actions, so that I can maintain job listings without candidate-specific features.

#### Acceptance Criteria

1. WHEN an Administrator views job offers, THE System SHALL NOT display an "Apply" button
2. WHEN an Administrator views a job offer, THE System SHALL display a "Delete Offer" button
3. WHEN an Administrator views a job offer, THE System SHALL display a "Show Details" button
4. WHEN an Administrator clicks "Delete Offer", THE System SHALL permanently remove the job offer from the database
5. WHEN an Administrator clicks "Show Details", THE System SHALL display complete job offer information including title, description, requirements, salary, location, and company information
6. WHEN a job offer is deleted by an Administrator, THE System SHALL remove associated applications and references
7. WHEN a job offer is deleted by an Administrator, THE System SHALL log the deletion action with Administrator identifier and timestamp
8. THE System SHALL restrict job offer deletion to users with role "admin"

### Requirement 10: Role-Based Access Control

**User Story:** As a system administrator, I want role-based access control for the workflow, so that only authorized users can perform moderation and approval actions.

#### Acceptance Criteria

1. THE System SHALL restrict Staff_Member review functions to users with role "staff"
2. THE System SHALL restrict Administrator approval functions to users with role "admin"
3. WHEN a user without role "staff" attempts to access Staff_Member functions, THE System SHALL return an authorization error
4. WHEN a user without role "admin" attempts to access Administrator functions, THE System SHALL return an authorization error
5. THE System SHALL authenticate all workflow requests using the existing token-based authentication system

### Requirement 11: Request Status Tracking

**User Story:** As a platform user, I want to track the status of my requests, so that I know where my submission is in the approval process.

#### Acceptance Criteria

1. THE System SHALL maintain Request_Status for all Requests throughout the workflow
2. WHEN a Request is created, THE System SHALL set Request_Status to "pending_staff_review"
3. WHEN a Staff_Member approves a Request, THE System SHALL set Request_Status to "staff_approved"
4. WHEN an Administrator approves a Request, THE System SHALL set Request_Status to "admin_approved"
5. WHEN a Request is deleted, THE System SHALL set Request_Status to "deleted"
6. THE System SHALL display current Request_Status to the request submitter
7. FOR ALL Request_Status transitions, THE System SHALL record the transition timestamp and user identifier

### Requirement 12: Staff Review Queue Management

**User Story:** As a staff member, I want to see my review queue organized and prioritized, so that I can efficiently process requests.

#### Acceptance Criteria

1. THE System SHALL display Requests in the Staff_Member queue ordered by submission timestamp (oldest first)
2. THE System SHALL display the submission date, submitter name, and request type for each queued Request
3. WHEN a Staff_Member completes a review action, THE System SHALL remove the Request from the Staff_Member queue
4. THE System SHALL display the total count of pending Requests in the Staff_Member queue
5. THE System SHALL allow Staff_Member to filter Requests by type (Candidate_Request or Company_Request)

### Requirement 13: Administrator Review Queue Management

**User Story:** As an administrator, I want to see my review queue organized by category, so that I can process similar requests together.

#### Acceptance Criteria

1. THE System SHALL display Requests in the Administrator queue grouped by Job_Category
2. THE System SHALL display the submission date, submitter name, request type, and assigned Job_Category for each queued Request
3. WHEN an Administrator completes an approval action, THE System SHALL remove the Request from the Administrator queue
4. THE System SHALL display the total count of pending Requests in the Administrator queue
5. THE System SHALL allow Administrator to filter Requests by Job_Category
6. THE System SHALL allow Administrator to sort Requests by submission date within each Job_Category

### Requirement 14: Audit Trail and Logging

**User Story:** As a system administrator, I want comprehensive logging of all workflow actions, so that I can audit the approval process and investigate issues.

#### Acceptance Criteria

1. WHEN a Staff_Member reviews a Request, THE System SHALL log the review action with Staff_Member identifier, Request identifier, action type, and timestamp
2. WHEN an Administrator performs an action, THE System SHALL log the action with Administrator identifier, Request identifier, action type, and timestamp
3. WHEN a Request_Status changes, THE System SHALL log the status transition with previous status, new status, user identifier, and timestamp
4. WHEN an Interview_Date is modified, THE System SHALL log the previous date, new date, Administrator identifier, and timestamp
5. THE System SHALL store all audit logs in a persistent database table
6. THE System SHALL retain audit logs for all Requests regardless of Request_Status

### Requirement 15: Notification System Integration

**User Story:** As a request submitter, I want to receive notifications about my request status, so that I stay informed about the approval process.

#### Acceptance Criteria

1. WHEN Request_Status changes to "staff_approved", THE System SHALL send a notification to the request submitter
2. WHEN Request_Status changes to "admin_approved", THE System SHALL send a notification to the request submitter
3. WHEN a Request is deleted, THE System SHALL send a notification to the request submitter with deletion reason
4. WHEN an Interview_Date is modified, THE System SHALL send a notification to the candidate with the new Interview_Date
5. THE System SHALL deliver notifications through the existing notification mechanism in the AtlassJobs platform

### Requirement 16: Data Validation and Integrity

**User Story:** As a system administrator, I want data validation throughout the workflow, so that the system maintains data integrity and prevents invalid state transitions.

#### Acceptance Criteria

1. THE System SHALL validate that Request_Status transitions follow the allowed workflow: pending_staff_review → staff_approved → admin_approved
2. THE System SHALL prevent Request_Status from transitioning backward (e.g., from admin_approved to staff_approved)
3. WHEN a Staff_Member attempts to approve a Request without assigning Job_Category, THE System SHALL return a validation error
4. WHEN an Administrator attempts to set an Interview_Date in the past, THE System SHALL return a validation error
5. THE System SHALL validate that all required Request fields are present before allowing status transitions
6. THE System SHALL enforce foreign key constraints between Requests and User, Profile, Category, and Interview tables

### Requirement 17: Administrator Session Logout

**User Story:** As an administrator, I want to logout from my session, so that I can securely disconnect from the admin dashboard.

#### Acceptance Criteria

1. THE Admin_Dashboard SHALL display a logout button in the navigation bar
2. WHEN an Administrator clicks the logout button, THE System SHALL invalidate the current Session
3. WHEN a Session is invalidated, THE System SHALL remove the authentication token
4. WHEN a Session is invalidated, THE System SHALL redirect the user to the login page
5. WHEN an Administrator logs out, THE System SHALL log the logout action with Administrator identifier and timestamp
6. THE System SHALL prevent access to Admin_Dashboard functions after Session invalidation

### Requirement 18: Test Data Seeding

**User Story:** As a developer, I want to seed the database with realistic test data, so that I can demonstrate and test the admin workflow functionality.

#### Acceptance Criteria

1. THE Seeder SHALL create multiple candidate profiles with realistic names, email addresses, phone numbers, and addresses
2. THE Seeder SHALL create multiple candidate profiles with varied skills, experience levels, and education backgrounds
3. THE Seeder SHALL create multiple job offers with realistic job titles, descriptions, requirements, salary ranges, and locations
4. THE Seeder SHALL create multiple job offers across different Job_Category values
5. THE Seeder SHALL create application records linking candidates to job offers with varied Request_Status values
6. THE Seeder SHALL create application records with Request_Status "pending_staff_review" for staff review testing
7. THE Seeder SHALL create application records with Request_Status "staff_approved" for administrator approval testing
8. THE Seeder SHALL create interview records with realistic dates, times, and locations for approved applications
9. THE Seeder SHALL create interview records with both past and future Interview_Date values
10. THE Seeder SHALL generate at least 10 candidate profiles, 15 job offers, 25 applications, and 10 interview records
11. WHEN the Seeder executes, THE System SHALL populate all Test_Data in a single transaction
12. THE Seeder SHALL use consistent, reproducible Test_Data for reliable testing across environments

### Requirement 19: Admin Profile Page Access

**User Story:** As an administrator, I want to access my dedicated profile page, so that I can view my CV review history and selection decisions.

#### Acceptance Criteria

1. WHEN an Administrator clicks on their profile, THE System SHALL navigate to the Admin_Profile_Page
2. THE Admin_Profile_Page SHALL display the Administrator's name and identifier
3. THE System SHALL restrict Admin_Profile_Page access to users with role "admin"
4. WHEN a user without role "admin" attempts to access Admin_Profile_Page, THE System SHALL return an authorization error
5. THE Admin_Profile_Page SHALL display navigation sections for CV submissions, candidate selections, and company selections

### Requirement 20: CV Submission Display

**User Story:** As an administrator, I want to view all CVs submitted to me for review, so that I can track my review workload and history.

#### Acceptance Criteria

1. THE Admin_Profile_Page SHALL display all CV_Submission records assigned to the Administrator
2. FOR ALL CV_Submission records, THE System SHALL display the candidate name, submission date, and Request_Status
3. THE System SHALL display CV_Submission records ordered by submission date (most recent first)
4. WHEN an Administrator views a CV_Submission, THE System SHALL provide a view action to display the full CV content
5. WHEN an Administrator views a CV_Submission, THE System SHALL provide a download action to retrieve the CV file
6. THE System SHALL store all CV_Submission records in the database with Administrator identifier, candidate identifier, submission timestamp, and file reference
7. THE System SHALL display the total count of CV_Submission records for the Administrator

### Requirement 21: CV Viewing and Download

**User Story:** As an administrator, I want to view and download candidate CVs, so that I can review candidate qualifications in detail.

#### Acceptance Criteria

1. WHEN an Administrator clicks view on a CV_Submission, THE System SHALL display the CV content in a readable format
2. WHEN an Administrator clicks download on a CV_Submission, THE System SHALL retrieve the CV file from storage
3. WHEN a CV file is downloaded, THE System SHALL preserve the original file format and filename
4. THE System SHALL support CV files in PDF, DOC, and DOCX formats
5. WHEN a CV file is not available, THE System SHALL display an error message indicating the file cannot be retrieved
6. THE System SHALL log all CV view and download actions with Administrator identifier and timestamp

### Requirement 22: Candidate Selection Tracking

**User Story:** As an administrator, I want to view all candidates I have selected, so that I can track my approval decisions.

#### Acceptance Criteria

1. THE Admin_Profile_Page SHALL display all Candidate Selection_Record entries for the Administrator
2. FOR ALL Candidate Selection_Record entries, THE System SHALL display the candidate name, selection date, and Job_Category
3. WHEN an Administrator approves a Candidate_Request, THE System SHALL create a Selection_Record in the database
4. THE Selection_Record SHALL store the Administrator identifier, Candidate identifier, selection timestamp, and Request identifier
5. THE System SHALL display Candidate Selection_Record entries ordered by selection date (most recent first)
6. THE System SHALL display the total count of approved candidates for the Administrator
7. THE System SHALL persist all Candidate Selection_Record entries in the database

### Requirement 23: Company Selection Tracking

**User Story:** As an administrator, I want to view all companies I have selected, so that I can track my company approval decisions.

#### Acceptance Criteria

1. THE Admin_Profile_Page SHALL display all Company Selection_Record entries for the Administrator
2. FOR ALL Company Selection_Record entries, THE System SHALL display the company name, selection date, and Job_Category
3. WHEN an Administrator approves a Company_Request, THE System SHALL create a Selection_Record in the database
4. THE Selection_Record SHALL store the Administrator identifier, Company identifier, selection timestamp, and Request identifier
5. THE System SHALL display Company Selection_Record entries ordered by selection date (most recent first)
6. THE System SHALL display the total count of approved companies for the Administrator
7. THE System SHALL persist all Company Selection_Record entries in the database

### Requirement 24: Admin Profile Database Persistence

**User Story:** As a system administrator, I want all admin profile data persisted in the database, so that admin review history and selections are permanently stored.

#### Acceptance Criteria

1. THE System SHALL create a database table for CV_Submission records with columns for identifier, Administrator identifier, Candidate identifier, submission timestamp, file path, and Request_Status
2. THE System SHALL create a database table for Selection_Record entries with columns for identifier, Administrator identifier, entity identifier (Candidate or Company), entity type, selection timestamp, Request identifier, and Job_Category
3. WHEN a CV is submitted to an Administrator, THE System SHALL insert a CV_Submission record into the database
4. WHEN an Administrator approves a Candidate_Request, THE System SHALL insert a Candidate Selection_Record into the database
5. WHEN an Administrator approves a Company_Request, THE System SHALL insert a Company Selection_Record into the database
6. THE System SHALL enforce foreign key constraints between CV_Submission records and User, Profile tables
7. THE System SHALL enforce foreign key constraints between Selection_Record entries and User, Request tables
8. FOR ALL Admin_Profile_Page data, THE System SHALL retrieve information from the database tables
9. THE System SHALL maintain referential integrity for all admin profile database records
