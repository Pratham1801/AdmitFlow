
import { useState } from 'react';

function StaffVerification({ staffAuth }) {
    const [applicationId, setApplicationId] = useState('');
    const [loadedApplicationId, setLoadedApplicationId] = useState(null);
    const [documents, setDocuments] = useState([]);
    const [rejectionReasons, setRejectionReasons] = useState({});
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');

    const fetchDocuments = async (id) => {
        try {
            setError('');
            setMessage('');

            const response = await fetch(
                `http://localhost:8080/api/v1/applications/${id}/documents`
            );

            if (!response.ok) {
                throw new Error('Unable to load documents.');
            }

            const data = await response.json();

            setDocuments(data);
            setLoadedApplicationId(id);
        } catch (err) {
            setDocuments([]);
            setLoadedApplicationId(null);
            setError(err.message);
        }
    };

    const handleLoadDocuments = (event) => {
        event.preventDefault();

        const id = Number(applicationId);

        if (!Number.isInteger(id) || id <= 0) {
            setError('Please enter a valid application ID.');
            return;
        }

        fetchDocuments(id);
    };

    const handleVerify = async (documentId) => {
        try {
            const response = await fetch(
                `http://localhost:8080/api/v1/applications/${loadedApplicationId}/documents/${documentId}/verify`,
                {
                    method: 'PUT',
                    headers: {
                        Authorization: staffAuth
                    }
                }
            );

            if (!response.ok) {
                throw new Error('Document verification failed.');
            }

            setMessage('Document verified successfully.');
            await fetchDocuments(loadedApplicationId);

        } catch (err) {
            setError(err.message);
        }
    };

    const handleReject = async (documentId) => {
        const rejectionReason = rejectionReasons[documentId]?.trim();

        if (!rejectionReason) {
            setError('Please enter a rejection reason.');
            return;
        }

        try {
            const response = await fetch(
                `http://localhost:8080/api/v1/applications/${loadedApplicationId}/documents/${documentId}/reject`,
                {
                    method: 'PUT',
                    headers: {
                        'Content-Type': 'application/json',
                        Authorization: staffAuth
                    },
                    body: JSON.stringify({ rejectionReason })
                }
            );

            if (!response.ok) {
                throw new Error('Document rejection failed.');
            }

            setMessage('Document rejected successfully.');
            await fetchDocuments(loadedApplicationId);

        } catch (err) {
            setError(err.message);
        }
    };

    return (
        <div className="staff-verification">
            <h2>Staff Document Verification</h2>

            <form onSubmit={handleLoadDocuments}>
                <label>Enter Application ID</label>

                <input
                    type="number"
                    min="1"
                    value={applicationId}
                    onChange={(event) =>
                        setApplicationId(event.target.value)
                    }
                    placeholder="Enter application ID"
                    required
                />

                <button type="submit">
                    Load Documents
                </button>
            </form>

            {message && (
                <p className="success-message">{message}</p>
            )}

            {error && (
                <p className="error-message">{error}</p>
            )}

            {loadedApplicationId !== null && (
                <>
                    <h3>
                        Documents for Application ID: {loadedApplicationId}
                    </h3>

                    {documents.length === 0 && (
                        <p>No documents available.</p>
                    )}

                    {documents.map((doc) => (
                        <div
                            className="document-status-item"
                            key={doc.id}
                        >
                            <h3>{doc.originalFileName}</h3>

                            <p>
                                <strong>Status:</strong>{' '}
                                {doc.verificationStatus}
                            </p>

                            {doc.verificationStatus !== 'VERIFIED' && (
                                <button
                                    onClick={() => handleVerify(doc.id)}
                                >
                                    Verify
                                </button>
                            )}

                            {doc.verificationStatus !== 'REJECTED' && (
                                <div>
                                    <input
                                        type="text"
                                        placeholder="Enter rejection reason"
                                        value={rejectionReasons[doc.id] || ''}
                                        onChange={(event) =>
                                            setRejectionReasons((previous) => ({
                                                ...previous,
                                                [doc.id]: event.target.value
                                            }))
                                        }
                                    />

                                    <button
                                        onClick={() => handleReject(doc.id)}
                                    >
                                        Reject
                                    </button>
                                </div>
                            )}

                            {doc.rejectionReason && (
                                <p>
                                    <strong>Rejection Reason:</strong>{' '}
                                    {doc.rejectionReason}
                                </p>
                            )}
                        </div>
                    ))}
                </>
            )}
        </div>
    );
}

export default StaffVerification;
