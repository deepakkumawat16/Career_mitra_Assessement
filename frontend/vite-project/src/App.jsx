import { useState } from "react";
import Dashboard from "./Dashboard";
import StudentForm from "./StudentForm";
import "./App.css";

function App() {
  const [current, setCurrent] = useState("dashboard");
  const [student, setStudent] = useState(null);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const goToForm = (studentData) => {
    setIsTransitioning(true);
    setStudent(studentData);
    setTimeout(() => {
      setCurrent("form");
      setIsTransitioning(false);
    }, 300);
  };

  const goToDashboard = () => {
    setIsTransitioning(true);
    setTimeout(() => {
      setCurrent("dashboard");
      setStudent(null);
      setIsTransitioning(false);
    }, 300);
  };

  return (
    <div className="app">
      <div className={`app-content ${isTransitioning ? 'transitioning' : ''}`}>
        {current === "dashboard" && (
          <Dashboard goToForm={goToForm} />
        )}

        {current === "form" && (
          <StudentForm 
            studentData={student} 
            goToDashboard={goToDashboard}
          />
        )}
      </div>
    </div>
  );
}

export default App;
