import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';
import { useForm } from "react-hook-form";
import { useDispatch } from 'react-redux';
import { login } from './redux/authSlice';
import Popup from './Popup';

function Login() {

  const { register, handleSubmit, reset } = useForm();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [showPopup, setShowPopup] = useState(false);
  const [popupMessage, setPopupMessage] = useState("");

  const LoginLogics = (data) => {

    const reusers = JSON.parse(localStorage.getItem("users")) || [];

    const validate = reusers.find(
      (user) => user.email === data.email && user.password === data.password
    );

    if (validate) {
      dispatch(login(validate));
      setPopupMessage(`Hey ${validate.name} welcome to Rasoi Ghar`);
      setShowPopup(true);
      setTimeout(() => {
        setShowPopup(false);
        navigate("/veg");
      }, 2000);
    } else {
      setPopupMessage("Login Failed! Please check your credentials.");
      setShowPopup(true);
      setTimeout(() => setShowPopup(false), 2000);
    }

    reset();
  }

  return (
    <>
      <Popup show={showPopup} message={popupMessage} />
      <form className="auth-form" onSubmit={handleSubmit(LoginLogics)}>
        <h2>Login</h2>
        <input
          type="email"
          placeholder='Enter your email'
          {...register("email", { required: true })}
        />

        <input
          type="password"
          placeholder='Enter your password'
          {...register("password", { required: true })}
        />

        <button type="submit">Login</button>

      </form>
    </>
  )
}

export default Login;