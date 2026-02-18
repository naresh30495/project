import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="container">
      <h1>Student Feedback & Evaluation System</h1>
      <p style={{ textAlign: "center", marginBottom: "20px" }}>
        Improve education quality through feedback
      </p>

      <div style={{ textAlign: "center" }}>
        <Link to="/login">Login</Link> |{" "}
        <Link to="/register">Register</Link>
      </div>
    </div>
  );
}

export default Home;
