import React from 'react'
// import Todo from './components/Todo'
// import Progress from './components/Progress'
// import Complete from './components/Complete'
import Navbar from './components/Navbar'
import { Navigate, Route, Routes, useNavigate } from 'react-router-dom'
import Login from './pages/Login'
import Create from './pages/Create'
import Board from './pages/Board'
import { useState } from 'react'
import axios from 'axios'
import Flash from './components/Flash'
import Intro from './pages/Intro'
import AddColumn from './components/AddColumn'
import { useEffect } from 'react'
import NewTodo from './components/NewTodo'
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import { toast } from "react-toastify";
import { useRef } from 'react'
import Forget from './pages/Forget'

import { API_URL } from "../src/config/api";


const App = () => {


  // signup hooks 
  const name = useRef('')
  const email = useRef('')
  const password = useRef('')
  const nameF = useRef('')
  const emailF = useRef('')
  const passwordF = useRef('')
  // const [name, setName] = useState("")
  // const [email, setEmail] = useState("")
  // const [password, setPassword] = useState("")

  const navigate = useNavigate();
  // login hooks 
  const emailL = useRef('')
  const passwordL = useRef('')

  const [token, setToken] = useState('')
  // columns 
  const [colA, setColA] = useState([])
  const [addNewCol, setAddNewCol] = useState(false)




  // posts 
  // const [post, setPost] = useState({})
  const [postId, setPostId] = useState(null)

  const AddPost = async (dataa) => {
    const res = await axios.post(`${API_URL}post/addPost`, dataa)
        console.log(res.data)

  }





  async function AddCol(col) {
    const res = await axios.post(`${API_URL}col/addCol`, { name: col },
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    )
    console.log(res.data)
    // console.log(res.data)
    setAddNewCol(false);
    getCols();

  }

  const getCols = async () => {

    const res = await axios.get(`${API_URL}col/getCol`, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`
      }
    });
    setColA(res.data.cols);
  }

  useEffect(() => {
    const savedToken = localStorage.getItem('token');
    if (savedToken) {
      setToken(savedToken);
    }
    // getCols()
  }, []);

  useEffect(() => {
    if (token) {
      getCols();
    } else {
      setColA([]);
    }
  }, [token]);






  // SignUp 
  const SignUp = async (e) => {
    e.preventDefault();
    if (name.current.value === '') {
      name.current.style.borderColor = 'red'
      name.current.style.color = 'rgb(245, 33, 33)'
      name.current.focus();
      return
    }
    if (email.current.value === '') {
      email.current.style.borderColor = 'red'
      email.current.style.color = 'rgb(245, 33, 33)'
      email.current.focus();
      return
    }
    if (password.current.value === '') {
      password.current.style.borderColor = 'red'
      password.current.style.color = 'rgb(245, 33, 33)'
      password.current.focus();
      return
    }
    name.current.style.color = '#ffffff'
    name.current.style.borderColor = '#e5e7eb'
    email.current.style.color = '#ffffff'
    email.current.style.borderColor = '#e5e7eb'
    password.current.style.color = '#ffffff'
    password.current.style.borderColor = '#e5e7eb'
    const obj = {
      name: name.current.value,
      email: email.current.value,
      password: password.current.value
    }
    try {
      const res = await axios.post(`${API_URL}auth/signup`, obj);
      // console.log(res.data);
      localStorage.setItem('token', res.data.user.token);
      setToken(res.data.user.token)

      toast.success(res.data.message);

      name.current.value = '';
      email.current.value = '';
      password.current.value = '';

      navigate('/login');
    } catch (err) {
      toast.error(err.response?.data.message || "SignUp Failed");

    }}

  // Forgot Password
  const ForgotPassword = async (e) => {
    e.preventDefault();
    if (nameF.current.value === '') {
      nameF.current.style.borderColor = 'red'
      nameF.current.style.color = 'rgb(245, 33, 33)'
      nameF.current.focus();
      return
    }
    if (emailF.current.value === '') {
      emailF.current.style.borderColor = 'red'
      emailF.current.style.color = 'rgb(245, 33, 33)'
      emailF.current.focus();
      return
    }
    if (passwordF.current.value === '') {
      passwordF.current.style.borderColor = 'red'
      passwordF.current.style.color = 'rgb(245, 33, 33)'
      passwordF.current.focus();
      return
    }
    nameF.current.style.color = '#ffffff'
    nameF.current.style.borderColor = '#e5e7eb'
    emailF.current.style.color = '#ffffff'
    emailF.current.style.borderColor = '#e5e7eb'
    passwordF.current.style.color = '#ffffff'
    passwordF.current.style.borderColor = '#e5e7eb'
    const obj = {
      name: nameF.current.value,
      email: emailF.current.value,
      password: passwordF.current.value
    }
    try {
      const res = await axios.post(`${API_URL}auth/forgotPassword`, obj);
      toast.success(res.data.message);
      console.log(res);
      nameF.current.value = '';
      emailF.current.value = '';
      passwordF.current.value = '';

      navigate('/login');
    } catch (err) {
      toast.error(err.response?.data.message || "Something went Wrong");

    }
  }

  // login 
  const HandleLogin = async (e) => {
    e.preventDefault();

     if (emailL.current.value === '') {
      emailL.current.style.borderColor = 'red'
      emailL.current.style.color = 'rgb(245, 33, 33)'
      emailL.current.focus();
      return
    }
    if (passwordL.current.value === '') {
      passwordL.current.style.borderColor = 'red'
      passwordL.current.style.color = 'rgb(245, 33, 33)'
      passwordL.current.focus();
      return
    }
    
    emailL.current.style.color = '#ffffff'
    emailL.current.style.borderColor = '#e5e7eb'
    passwordL.current.style.color = '#ffffff'
    passwordL.current.style.borderColor = '#e5e7eb'






    const obj = {
      email: emailL.current.value,
      password: passwordL.current.value
    }

    try {
      const res = await axios.post(`${API_URL}auth/login`, obj);
      console.log(res.data);
      localStorage.setItem('user',JSON.stringify( res.data.user.name));

      setToken(res.data.user.token)


      // console.log(res.data)

      toast.success(res.data.message);

      localStorage.setItem('isAuth', 'true');
      localStorage.setItem('token', res.data.user.token);


      // await getCols();


      emailL.current.value = '';
      passwordL.current.value = '';

      navigate('/');
    } catch (err) {
      toast.warn(err.response?.data.message || "Login Failed");

    }
  }

  const HandleLogout = async () => {
    try {
      await axios.post(`${API_URL}auth/logout`, {}, {
        withCredentials: true
      });
      setToken('');
      setColA([])
      setPostId('')
      localStorage.removeItem('isAuth');
      localStorage.removeItem('token');
      navigate('/');
      toast.success("Log Out Successfully");

    } catch (err) {
      toast.error(err.response?.data || err.message);
    }
  }





  return (
    <div className='text-white'>
      <Navbar HandleLogout={HandleLogout} />
      <Routes>
        <Route
          path='/'
          element={
            localStorage.getItem('isAuth') ? <Board  setColA={setColA} getCols={getCols} colA={colA} setAddNewCol={setAddNewCol} postId={postId} setPostId={setPostId} AddPost={AddPost} HandleLogout={HandleLogout} /> : <Intro />
          }
        />
        <Route path='/login' element={
          !localStorage.getItem('isAuth') &&
          <Login email={emailL} password={passwordL} HandleLogin={HandleLogin} />} />
        <Route path='/login/ForgotPassword' element={
          !localStorage.getItem('isAuth') &&
          <Forget name={nameF} email={emailF} password={passwordF} ForgotPassword={ForgotPassword} />} />
        <Route path='/signup' element={
          !localStorage.getItem('isAuth') && <Create SignUp={SignUp} name={name} email={email} password={password} />} />
      </Routes>

      {addNewCol &&
        <AddColumn AddCol={AddCol} setAddNewCol={setAddNewCol} />
      }
      {postId &&
        <NewTodo AddPost={AddPost} postId={postId} setPostId={setPostId} />
      }
      <ToastContainer
        position="bottom-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        pauseOnHover
        draggable
        theme="dark"
      />
    </div>
  )
}

export default App