import React from 'react';
import { Download, Users, X } from 'lucide-react';
import { useSession } from '../context/SessionContext';

const NameModal = () => {
  const { 
    showNameModal, 
    setShowNameModal, 
    studentNames, 
    setStudentNames, 
    downloadReport, 
    isDownloading 
  } = useSession();

  if (!showNameModal) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-container card">
        <button className="btn-close" onClick={() => setShowNameModal(false)}>
          <X size={20} />
        </button>
        
        <div className="modal-header">
          <Users size={32} className="icon-primary" />
          <h2>Session Complete</h2>
          <p>Provide names to finalize the engagement report.</p>
        </div>

        <div className="modal-body">
          <label htmlFor="studentNames">Student Names (comma separated)</label>
          <input 
            id="studentNames"
            type="text"
            placeholder="e.g. Liam, Sophia, Noah"
            value={studentNames}
            onChange={(e) => setStudentNames(e.target.value)}
            className="input-primary"
            autoFocus
          />
        </div>

        <div className="modal-footer">
          <button 
            disabled={isDownloading || !studentNames}
            onClick={downloadReport}
            className="btn-download"
          >
            {isDownloading ? 'Generating...' : <><Download size={18} /> Download PDF Report</>}
          </button>
          <button className="btn-secondary" onClick={() => setShowNameModal(false)}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default NameModal;
