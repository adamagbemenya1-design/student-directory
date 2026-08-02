import React from 'react';

// Receives student object, boolean expansion status, and toggle function through props
export default function StudentCard({ student, isExpanded, onToggle }) {
  return (
    // Clicking the main card container triggers the parent's toggle function
    <div className="student-card" onClick={onToggle}>
      <h3 className="student-name">{student.name}</h3>
      <p className="student-info"><strong>Cohort:</strong> {student.cohort}</p>
      <p className="student-info"><strong>Skill Level:</strong> {student.skillLevel}</p>

      {/* Conditionally render bio and GitHub link only if isExpanded is true */}
      {isExpanded && (
        <div className="student-details">
          <p className="student-info"><strong>Bio:</strong> {student.bio}</p>
          <p className="student-info">
            <strong>GitHub:</strong>{' '}
            <a 
              href={student.github} 
              target="_blank" 
              rel="noopener noreferrer"
              className="github-link"
              // e.stopPropagation prevents clicking the link from accidentally collapsing the card container
              onClick={(e) => e.stopPropagation()}
            >
              {student.github}
            </a>
          </p>
        </div>
      )}
    </div>
  );
}