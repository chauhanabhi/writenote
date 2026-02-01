import { Link, NavLink } from 'react-router-dom';
import { useState } from 'react';
import {auth, provider} from "../firebase/config";
import { signInWithPopup, signOut } from 'firebase/auth';
import Logo from "../assets/logo.png"

export const Header = () => {
const [isAuth, setIsAuth] = useState(JSON.parse(localStorage.getItem("isAuth") || false));

 const handleLogin = async () => {
  try{
    const result = await signInWithPopup(auth, provider);
    console.log("Logged in user", result);
    setIsAuth(true);
    localStorage.setItem("isAuth", true)
  }
  catch(error){
    console.error(error);
  }
 }
  const handleLogOut = async() => {
     try{
      await signOut(auth);
      setIsAuth(false) ;
      localStorage.setItem("isAuth", false)
     }
     catch(error){
        console.error(error);
     }
    }
  

  return (
    <header>
      <Link to="/" className="logo">
        <img src={Logo} alt="Weite post Logo" />
        <span>Write note</span>
      </Link>
      <nav className="nav">
        <NavLink to="/" className="link" end>Home</NavLink>
        {isAuth ? (
          <>
            <NavLink to="/create" className="link">Create</NavLink>
            <button onClick={handleLogOut} className='auth'>Logout</button>
          </>
        )
          :
          (<button onClick={handleLogin} className='auth'>Login</button>)}

      </nav>
    </header>
  )
}
