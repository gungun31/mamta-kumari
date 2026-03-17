import React from 'react'
import {BrowserRouter, NavLink, Route, Routes} from "react-router-dom"
import { useSelector, useDispatch } from "react-redux";
import { logout } from "./redux/authSlice";
import Home from './Home';
import Veg from './Veg';
import NonVeg from './NonVeg';
import Drinks from './Drinks';
import Cart from './Cart';
import Offers from './Offers';
import Footer from './Footer';
import Orders from './Orders';
import Register from './Register';
import Login from './Login';
import './App.css';
import Add from './Add';

function App() {
  const cart = useSelector((state) => state.cart);
  const { user } = useSelector((state) => state.auth);
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const dispatch = useDispatch();

  React.useEffect(() => {
    document.title = "Rasoi Ghar";
    let link = document.querySelector("link[rel~='icon']");
    if (!link) {
      link = document.createElement('link');
      link.rel = 'icon';
      document.head.appendChild(link);
    }
    link.href = "data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><text y=%22.9em%22 font-size=%2290%22>🥘</text></svg>";
  }, []);

  return (
    <>

   <BrowserRouter>
      <nav className="navbar">
        <div className="logo">🥘 Rasoi<span className="logo-accent">Ghar</span></div>
        <div className="nav-links">
          <NavLink to="/home" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>Home</NavLink>
          <NavLink to="/veg" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>Veg</NavLink>
          <NavLink to="/nonveg" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>Non Veg</NavLink>
          <NavLink to="/drinks" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>Drinks</NavLink>
          <NavLink to="/offers" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>Offers</NavLink>
          <NavLink to="/cart" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>Cart ({totalItems})</NavLink>
          <NavLink to="/orders" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>Orders</NavLink>
          <NavLink to="/add" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>Add</NavLink>
          
          {user ? (
            <>
              <button className="nav-link logout-button" onClick={() => dispatch(logout())}>Logout</button>
            </>
          ) : (
            <>
              <NavLink to="/Register" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>Register</NavLink>
              <NavLink to="/Login" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>Login</NavLink>
            </>
          )}
        </div>
      </nav>

      <div className="page-container">
        <Routes>
          <Route path="/home" element={<Home/>}/>
          <Route path="/" element={<Home/>}/>
          <Route path="/veg" element={<Veg />} />
          <Route path="/nonveg" element={<NonVeg />}/>
          <Route path="/drinks" element={<Drinks />}/>
          <Route path="/cart" element={<Cart />}/>
          <Route path="/offers" element={<Offers />}/>
          <Route path="/orders" element={<Orders />}/>
          <Route path="/Register" element={<Register />}/>
          <Route path="/Login" element={<Login />}/>
           <Route path="/Add" element={<Add />}/>
        </Routes>
      </div>
      <Footer />
    </BrowserRouter>
    </>
  )
}

export default App;
