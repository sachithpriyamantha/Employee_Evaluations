import React, { useState } from "react";
import HRAspectsModal from "./HRAspectsModal";
import EvaluationScore from "./EvaluationScore";

const ParentComponent = () => {
  const [hrAspectsScore, setHrAspectsScore] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleSaveHrAspects = (score) => {
  
    setHrAspectsScore(score); 
  };

  return (
    <>
      <EvaluationScore hrAspectsScore={hrAspectsScore} />
      <button onClick={() => setIsModalOpen(true)}>Open Modal</button>
      {isModalOpen && (
        <HRAspectsModal 
          onSave={handleSaveHrAspects} 
          closePopup={() => setIsModalOpen(false)} 
        />
      )}
    </>
  );
};

export default ParentComponent;