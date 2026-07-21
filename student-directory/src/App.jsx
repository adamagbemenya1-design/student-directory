import React, { useState } from 'react';
import { studentsData } from './data/students.js'; // Import hardcoded student array
import StudentCard from './components/StudentCard.jsx'; // Import reusable card component
import './App.css'; // Import stylesheet

export default function App() {
  // LIFTED STATE: Track an array of IDs for students whose cards are currently expanded
  const [expandedIds, setExpandedIds] = useState([]);

  // Function to handle toggling a card open or closed based on its unique ID
  const handleToggle = (id) => {
    if (expandedIds.includes(id)) {
      // If already expanded, filter it out (collapse it)
      setExpandedIds(expandedIds.filter((item) => item !== id));
    } else {
      // If not expanded, add its ID to the array (expand it)
      setExpandedIds([...expandedIds, id]);
    }
  };

  return (
    <div className="app-container">
      <h1 className="app-title">Student Directory</h1>
      
      {/* Top-level counter utilizing the length of the lifted state array */}
      <p className="counter">
        {expandedIds.length} {expandedIds.length === 1 ? 'student' : 'students'} expanded
      </p>

      <div className="cards-container">
        {/* Loop through the student array and render a StudentCard component for each */}
        {studentsData.map((student) => (
          <StudentCard 
            key={student.id}
            student={student}
            // Check if this specific student's ID exists in the expanded array
            isExpanded={expandedIds.includes(student.id)}
            // Pass the toggle function down via props
            onToggle={() => handleToggle(student.id)}
          />
        ))}
      </div>
    </div>
  );
}