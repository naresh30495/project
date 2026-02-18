function Login() {
  return (
    <div className="container">
      <h2>Login</h2>
      <input placeholder="Email" />
      <input type="password" placeholder="Password" />
      <select>
        <option>Student</option>
        <option>Admin</option>
      </select>
      <button>Login</button>
    </div>
  );
}

export default Login;
