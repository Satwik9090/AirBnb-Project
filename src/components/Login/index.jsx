import { useState } from "react";

const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [email, setEmail] = useState("");
  const [showSubmitError, setShowSubmitError] = useState(false);
  const [isLogin, setLogin] = useState(false);
  

  const onChangeUsername = (event) => {
    setUsername(event.target.value);
  };

  const onChangePassword = (event) => {
    setPassword(event.target.value);
  };

  const onChangeEmail = (event) => {
    setEmail(event.target.value);
  };

  return isLogin ? (
    <div className="login-form-container">
      <div>
        <form className="form-container">
          <h1>Login on AirBnb</h1>
          <div>
              <label htmlFor="username">Username</label>
              <input
                type="text"
                id="username"
                value={username}
                onChange={onChangeUsername}
                placeholder="Username"
              />
            </div>
            <div>
              <label htmlFor="password">Password</label>
              <input
                type="password"
                id="password"
                value={password}
                onChange={onChangePassword}
                placeholder="Password"
              />
            </div>
            <button type="submit" className="login-button">
              Login
            </button>
            {showSubmitError && (
              <p className="error-message">
                You must login to make any changes.
              </p>
            )}
          </form>
        </div>
      </div>
    ) : (
      <div className="login-form-container">
        <div>
          <form className="form-container" onSubmit={this.submitSignUpForm}>
            <h1>SignUp on AirBnb</h1>
            <div>
              <label htmlFor="username">Username</label>
              <input
                type="text"
                id="username"
                value={username}
                onChange={onChangeUsername}
                placeholder="Username"
              />
            </div>
            <div>
              <label htmlFor="email">E-mail</label>
              <input
                type="email"
                id="email"
                value={email}
                onChange={onChangeEmail}
                placeholder="Email"
              />
            </div>
            <div>
              <label htmlFor="password">Password</label>
              <input
                type="password"
                id="password"
                value={password}
                onChange={onChangePassword}
                placeholder="Password"
              />
            </div>
            <button type="submit" className="login-button">
              Register
            </button>
          </form>
        </div>
      </div>
    );
  }
export default Login;
