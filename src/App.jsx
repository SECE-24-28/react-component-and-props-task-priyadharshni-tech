import Student from "./components/Student";
import "./App.css";

function App() {
  return (
    <div className="container">
      <h1>Student Details</h1>

      <Student
        name="Priya"
        department="CSE"
        year="3"
      />

      <Student
        name="Arun"
        department="IT"
        year="2"
      />

      <Student
        name="Keerthi"
        department="ECE"
        year="4"
      />
    </div>
  );
}

export default App;