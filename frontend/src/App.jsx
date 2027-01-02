import { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [documents, setDocuments] = useState([]);
  const [documentError, setDocumentError] = useState('');
  const [applicationId, setApplicationId] = useState(
      () => localStorage.getItem('admitflowApplicationId')
  );

  useEffect(() => {
    if (!applicationId) {
      setDocuments([]);
      setDocumentError('');
      return;
    }

    const fetchDocuments = async () => {
      try {
        const response = await fetch(
          `http://localhost:8080/api/v1/applications/${applicationId}/documents`
        );

        if (!response.ok) {
          throw new Error('Unable to fetch documents.');
        }

        const data = await response.json();
        setDocuments(data);
        setDocumentError('');
      } catch (error) {
        setDocumentError(error.message);
      }
    };

    fetchDocuments();
    window.addEventListener('documents-updated', fetchDocuments);

    return () => {
      window.removeEventListener('documents-updated', fetchDocuments);
    };
  }, [applicationId]);

  const [formData, setFormData] = useState({
    // Personal Details
    firstName: '',
    middleName: '',
    lastName: '',
    dateOfBirth: '',
    gender: '',
    email: '',
    mobileNumber: '',

    // Address Details
    address: '',
    city: '',
    state: '',
    pincode: '',

    // Admission Details
    admissionRoute: '',
    qualifyingExam: '',
    qualifyingMarks: '',
    sscMathsMarks: ''
  });

  const [message, setMessage] = useState('');
  const [uploadedFiles, setUploadedFiles] = useState([]);
  const [uploadError, setUploadError] = useState('');

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value
    }));

    setMessage('');
  };

  const handleRouteChange = (event) => {
    const route = event.target.value;

    setFormData((previousData) => ({
      ...previousData,
      admissionRoute: route,
      qualifyingExam: '',
      qualifyingMarks: '',
      sscMathsMarks: ''
    }));

    setMessage('');
  };

    const handleFileChange = (event) => {
        const selectedFiles = Array.from(event.target.files);

        setUploadError('');

        const allowedTypes = [
            'application/pdf',
            'image/jpeg',
            'image/png'
        ];

        const validFiles = [];

        for (const file of selectedFiles) {
            if (file.size > 2 * 1024 * 1024) {
                setUploadError(`${file.name} exceeds the 2 MB limit.`);
                continue;
            }

            if (!allowedTypes.includes(file.type)) {
                setUploadError(`${file.name} is not a supported file type.`);
                continue;
            }

            validFiles.push(file);
        }

        setUploadedFiles((previousFiles) => [
            ...previousFiles,
            ...validFiles
        ]);

        event.target.value = '';
    };
  const handleRemoveFile = (indexToRemove) => {
    setUploadedFiles((previousFiles) =>
      previousFiles.filter((_, index) => index !== indexToRemove)
    );
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!applicationId && uploadedFiles.length === 0) {
      setUploadError('Please select at least one document.');
      return;
    }

    setUploadError('');
    setMessage('');

    try {
      let activeApplicationId = applicationId;

      // Submit application details only once.
      if (!activeApplicationId) {
        const applicationPayload = {
          ...formData,
          qualifyingMarks: Number(formData.qualifyingMarks),
          sscMathsMarks:
            formData.admissionRoute === 'FIRST_YEAR'
              ? Number(formData.sscMathsMarks)
              : null
        };

        const applicationResponse = await fetch(
          'http://localhost:8080/api/applications',
          {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json'
            },
            body: JSON.stringify(applicationPayload)
          }
        );

        if (!applicationResponse.ok) {
          const errorText = await applicationResponse.text();
          throw new Error(
            errorText || 'Application submission failed.'
          );
        }

        const applicationData = await applicationResponse.json();

        if (!applicationData.applicationId) {
          throw new Error('The server did not return an application ID.');
        }

        activeApplicationId = applicationData.applicationId;
        setApplicationId(activeApplicationId);
        localStorage.setItem(
          'admitflowApplicationId',
          activeApplicationId.toString()
        );
      }

      // Upload selected documents against the newly created application.
      for (const file of uploadedFiles) {
        const documentFormData = new FormData();
        documentFormData.append('file', file);

        const uploadResponse = await fetch(
          `http://localhost:8080/api/v1/applications/${activeApplicationId}/documents`,
          {
            method: 'POST',
            body: documentFormData
          }
        );

        if (!uploadResponse.ok) {
          const errorText = await uploadResponse.text();
          throw new Error(
            errorText || `Upload failed for ${file.name}.`
          );
        }

        const uploadedDocument = await uploadResponse.json();

        setDocuments((previousDocuments) => [
          ...previousDocuments,
          uploadedDocument
        ]);

        setUploadedFiles((previousFiles) =>
          previousFiles.filter((item) => item !== file)
        );
      }

      // Refresh the list from the backend after uploads finish.
      const documentsResponse = await fetch(
        `http://localhost:8080/api/v1/applications/${activeApplicationId}/documents`
      );

      if (documentsResponse.ok) {
        const documentsData = await documentsResponse.json();
        setDocuments(documentsData);
      }

      setMessage(
        'Application submitted and documents uploaded successfully.'
      );
    } catch (error) {
      setUploadError(error.message);
    }
  };

  return (
    <div className="admitflow-container">
      <header className="app-header">
        <h1>AdmitFlow</h1>
        <p>Diploma Admissions Management System</p>
        <h2>Deccan Institute of Polytechnic, Pune</h2>
      </header>

      <main className="form-container">
        <div className="form-heading">
          <h2>Online Admission Application</h2>
          <p>Please enter your personal information below.</p>
        </div>

        <div className="progress-section">
          <span>Step 1 of 3</span>
          <div className="progress-bar">
            <div className="progress-fill"></div>
          </div>
          <p>Personal Details</p>
        </div>

        <form onSubmit={handleSubmit}>
          {/* Personal Information */}
          <h3>Personal Information</h3>

          <div className="form-grid">
            <div className="form-group">
              <label>First Name *</label>
              <input
                type="text"
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
                placeholder="Enter first name"
                maxLength="100"
                required
              />
            </div>

            <div className="form-group">
              <label>Middle Name</label>
              <input
                type="text"
                name="middleName"
                value={formData.middleName}
                onChange={handleChange}
                placeholder="Enter middle name"
                maxLength="100"
              />
            </div>

            <div className="form-group">
              <label>Last Name *</label>
              <input
                type="text"
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
                placeholder="Enter last name"
                maxLength="100"
                required
              />
            </div>

            <div className="form-group">
              <label>Date of Birth *</label>
              <input
                type="date"
                name="dateOfBirth"
                value={formData.dateOfBirth}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Gender *</label>
              <select
                name="gender"
                value={formData.gender}
                onChange={handleChange}
                required
              >
                <option value="">Select gender</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div className="form-group">
              <label>Email Address *</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="example@email.com"
                maxLength="150"
                required
              />
            </div>

            <div className="form-group">
              <label>Mobile Number *</label>
              <input
                type="tel"
                name="mobileNumber"
                value={formData.mobileNumber}
                onChange={handleChange}
                placeholder="Enter 10-digit mobile number"
                pattern="[6-9][0-9]{9}"
                maxLength="10"
                required
              />
            </div>
          </div>

          {/* Address Details */}
          <h3 className="address-heading">Address Details</h3>

          <div className="form-grid">
            <div className="form-group full-width">
              <label>Full Address *</label>
              <textarea
                name="address"
                value={formData.address}
                onChange={handleChange}
                placeholder="Enter your full address"
                rows="3"
                required
              />
            </div>

            <div className="form-group">
              <label>City *</label>
              <input
                type="text"
                name="city"
                value={formData.city}
                onChange={handleChange}
                placeholder="Enter city"
                required
              />
            </div>

            <div className="form-group">
              <label>State *</label>
              <input
                type="text"
                name="state"
                value={formData.state}
                onChange={handleChange}
                placeholder="Enter state"
                required
              />
            </div>

            <div className="form-group">
              <label>PIN Code *</label>
              <input
                type="text"
                name="pincode"
                value={formData.pincode}
                onChange={handleChange}
                placeholder="6-digit PIN code"
                pattern="[0-9]{6}"
                maxLength="6"
                required
              />
            </div>
          </div>

          {/* Admission Details */}
          <h3 className="address-heading">Admission Details</h3>

          <div className="form-grid">
            <div className="form-group">
              <label>Admission Route *</label>
              <select
                name="admissionRoute"
                value={formData.admissionRoute}
                onChange={handleRouteChange}
                required
              >
                <option value="">Select admission route</option>
                <option value="FIRST_YEAR">First-Year</option>
                <option value="LATERAL_ENTRY">Lateral-Entry</option>
              </select>
            </div>

            {formData.admissionRoute && (
              <div className="form-group">
                <label>Qualifying Examination *</label>

                <select
                  name="qualifyingExam"
                  value={formData.qualifyingExam}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select examination</option>

                  {formData.admissionRoute === 'FIRST_YEAR' && (
                    <option value="SSC">SSC / Class 10</option>
                  )}

                  {formData.admissionRoute === 'LATERAL_ENTRY' && (
                    <>
                      <option value="HSC_SCIENCE">HSC Science</option>
                      <option value="HSC_TECHNICAL">HSC Technical</option>
                      <option value="ITI_TWO_YEAR">ITI (Two Years)</option>
                    </>
                  )}
                </select>
              </div>
            )}

            {formData.qualifyingExam && (
              <>
                <div className="form-group">
                  <label>
                    {formData.admissionRoute === 'FIRST_YEAR'
                      ? 'SSC Percentage *'
                      : 'Qualifying Examination Percentage *'}
                  </label>

                  <input
                    type="number"
                    name="qualifyingMarks"
                    value={formData.qualifyingMarks}
                    onChange={handleChange}
                    placeholder="Enter percentage"
                    min="0"
                    max="100"
                    step="0.01"
                    required
                  />
                </div>

                {formData.admissionRoute === 'FIRST_YEAR' && (
                  <div className="form-group">
                    <label>SSC Mathematics Marks (%) *</label>

                    <input
                      type="number"
                      name="sscMathsMarks"
                      value={formData.sscMathsMarks}
                      onChange={handleChange}
                      placeholder="Enter Mathematics marks"
                      min="0"
                      max="100"
                      step="0.01"
                      required
                    />
                  </div>
                )}
              </>
            )}
          </div>

          {/* Document Upload */}
          <h3 className="address-heading">Document Upload</h3>

          <div className="document-upload-section">
            <p>
              Select your admission documents. Maximum file size: 2 MB per document.
            </p>

            <div className="form-group">
              <label htmlFor="documents">Choose Documents *</label>

              <input
                type="file"
                id="documents"
                accept=".pdf,.jpg,.jpeg,.png"
                multiple
                onChange={handleFileChange}
              />
            </div>

            {uploadError && (
              <p className="error-message">{uploadError}</p>
            )}

            {uploadedFiles.length > 0 && (
              <div className="uploaded-files">
                <h4>Selected Documents</h4>

                {uploadedFiles.map((file, index) => (
                  <div
                    className="uploaded-file"
                    key={`${file.name}-${index}`}
                  >
                    <span>{file.name}</span>

                    <button
                      type="button"
                      onClick={() => handleRemoveFile(index)}
                    >
                      Remove
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Uploaded Documents Status */}
          <div className="document-status-section">
            <h3>Document Verification Status</h3>

            {documentError && (
              <p className="error-message">{documentError}</p>
            )}

            {documents.length === 0 && !documentError && (
              <p>No documents found.</p>
            )}

            {documents.map((doc) => (
              <div className="document-status-item" key={doc.id}>
                <p>
                  <strong>Document:</strong> {doc.originalFileName}
                </p>

                <p>
                  <strong>Status:</strong> {doc.verificationStatus}
                </p>

                {doc.rejectionReason && (
                  <p>
                    <strong>Rejection Reason:</strong> {doc.rejectionReason}
                  </p>
                )}
              </div>
            ))}
          </div>

          <button type="submit" className="submit-button">
            Save Application Details
          </button>

          {message && (
            <p className="success-message">{message}</p>
          )}
        </form>
      </main>

      <footer className="app-footer">
        <p>© 2026 AdmitFlow | Deccan Institute of Polytechnic</p>
      </footer>
    </div>
  );
}

export default App;
