import React, { useState } from 'react'
import { useForm } from 'react-hook-form';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { login } from './redux/authSlice';
import Popup from './Popup';

function Register() {
    const {register, handleSubmit, reset} = useForm();
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const [showPopup, setShowPopup] = useState(false);
    const [popupMessage, setPopupMessage] = useState("");

    const SubmitLogics = (data) => {
        const users = JSON.parse(localStorage.getItem("users")) || [];
        users.push(data);
        localStorage.setItem("users", JSON.stringify(users));

        // Automatically log in the user after registration
        dispatch(login(data));

        setPopupMessage(`Hey ${data.name} welcome to Rasoi Ghar`);
        setShowPopup(true);
        setTimeout(() => {
            setShowPopup(false);
            navigate('/veg'); // Redirect to a relevant page
        }, 2000);
        reset();
    }

  return (
    <>
      <Popup show={showPopup} message={popupMessage} />
      <form className="auth-form" onSubmit={handleSubmit(SubmitLogics)}>
        <h2>Register</h2>
        <input type="text" placeholder='Full Name' 
        {...register("name", {required: true})} 
        />

        <input type="password" placeholder='Enter password'
        {...register("password", {required: true})} 
        />

         <input type="email" placeholder='Enter email id'
        {...register("email", {required: true})}
        />

         <input type="tel" placeholder='Enter Mobile No.'
        {...register("mobile", {required: true})} 
        />

        <button type="submit"> Register </button>
      </form>
    </>
  )
}
export default Register;