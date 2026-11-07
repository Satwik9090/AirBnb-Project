import { useState } from "react";
import { useNavigate } from "react-router-dom";

import api from "../../utils/api";
import airbnbShortLogo from "../../assets/airbnb-small-logo.svg";

import {LoginFormContainer, LoginHeader,
  AirbnbLogo,
  LoginHeading, FormContainer, InputField, LoginButton, ErrorMessage, ButtonLoader, Spinner} from './styledComponent'

const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [email, setEmail] = useState("");

  const [showSubmitError, setShowSubmitError] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [isLogin, setLogin] = useState(false);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  // LOGIN PROCEDURE
  const handleLoginForm = async (event) => {
    event.preventDefault();

    setShowSubmitError(false);
    setErrorMsg("");
    setLoading(true);

    try {
      const response = await api.post("/auth/login", {
        email,
        password
      });

      console.log("Login successful:", response.data);

      // Clear form
      setEmail("");
      setPassword("");

      // Navigate after successful login
      navigate("/home");

    } catch (error) {
      setShowSubmitError(true);

      setErrorMsg(
        error.response?.data?.message ||
        "Login failed. Please try again."
      );

    } finally {
      setLoading(false);
    }
  };

  // SIGNUP PROCEDURE
  const handleSignUpForm = async (event) => {
    event.preventDefault();

    setShowSubmitError(false);
    setErrorMsg("");
    setLoading(true);

    try {
      const response = await api.post("/auth/signup", {
        name: username,
        email,
        password
      });

      console.log("Signup successful:", response.data);

      // Clear form
      setUsername("");
      setEmail("");
      setPassword("");

      // Navigate after successful registration
      navigate("/home");

    } catch (error) {
      setShowSubmitError(true);

      setErrorMsg(
        error.response?.data?.message ||
        "Registration failed. Please try again."
      );

    } finally {
      setLoading(false);
    }
  };

  return isLogin ? (
    // LOGIN FORM
    <div>
      <LoginFormContainer>
        <FormContainer
          onSubmit={handleLoginForm}
        >
          <LoginHeader>
            <AirbnbLogo src={airbnbShortLogo} alt='Airbnb Logo' />
            <LoginHeading>Login on AirBnb</LoginHeading>
          </LoginHeader>
          
          <div>
            <InputField
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="Email"
              required
            />
          </div>

          <div>
            <InputField
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="Password"
              required
            />
          </div>

          <LoginButton
            type="submit"
            disabled={loading}
          >
            {loading ? (
              <ButtonLoader>
                <Spinner />
                Logging in...
              </ButtonLoader>
            ) : (
              "Login"
            )}
          </LoginButton>

          {showSubmitError && (
            <ErrorMessage className="error-message">
              {errorMsg}
            </ErrorMessage>
          )}

          <p>
            Don't have an account?
            <button
              type="button"
              onClick={() => {
                setLogin(false);
                setShowSubmitError(false);
                setErrorMsg("");
              }}
            >
              Sign Up
            </button>
          </p>
        </FormContainer>
      </LoginFormContainer>
    </div>

  ) : (
    // SIGNUP FORM
    <div className="login-form-container">
      <LoginFormContainer>
        <FormContainer
          className="form-container"
          onSubmit={handleSignUpForm}
        >
          <LoginHeader>
            <AirbnbLogo src={airbnbShortLogo} alt='Airbnb Logo' />
            <LoginHeading>SignUp on AirBnb</LoginHeading>
          </LoginHeader>

          <div>
            <InputField
              type="text"
              value={username}
              onChange={(event) => setUsername(event.target.value)}
              placeholder="Username"
              required
              minLength={2}
            />
          </div>

          <div>
            <InputField
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="Email"
              required
            />
          </div>

          <div>
            <InputField
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="Password"
              minLength={8}
              required
            />
          </div>

          <LoginButton
              type="submit"
              className="login-button"
              disabled={loading}
          >
              {loading ? (
                  <ButtonLoader>
                      <Spinner />
                      Creating account...
                  </ButtonLoader>
              ) : (
                  "Sign Up"
              )}
          </LoginButton>

          {showSubmitError && (
            <ErrorMessage className="error-message">
              {errorMsg}
            </ErrorMessage>
          )}

          <p>
            Already have an account?
            <button
              type="button"
              onClick={() => {
                setLogin(true);
                setShowSubmitError(false);
                setErrorMsg("");
              }}
            >
              Login
            </button>
          </p>
        </FormContainer>
      </LoginFormContainer>
    </div>
  );
};

export default Login;