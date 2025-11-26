import Tab from "@/components/Seo";
import Link from "next/Link";
import { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import auth from '../../net/auth';


export default function Login() {

  const [ email, setEmail ] = useState('');
  const [ password, setPassword ] = useState ('');

  const submit = () => {
    console.log({email, password});
    signInWithEmailAndPassword(auth, email, password).then( res =>{
      alert('로그인 성공');
      window.location.replace = "/";
    })
    .catch(error =>{
      console.warn(error);
      alert('로그인에 실패했습니다.');
    });
  }

  return (
    <div className="flex flex-col justify-center items-center h-screen">
      <Tab title="Login" />
      <h1 className="text-3xl font-bold mb-6">Welcome back!</h1>
      <form className="bg-white shadow-md rounded px-12 pt-10 pb-12 mb-4">
        <div className="mb-4">
          <label className="block text-gray-700 font-bold mb-2" htmlFor="username">
            Email
          </label>
          <input
            className="shadow appearance-none border rounded w-full py-2 px-3 mb-5 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            id="email"
            type="email"
            placeholder="Username"
            onChange={event => setEmail(event.target.value)}
          />
        </div>
        <div className="mb-6">
          <label className="block text-gray-700 font-bold mb-2" htmlFor="password">
            Password
          </label>
          <input
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 mb-3 leading-tight focus:outline-none focus:shadow-outline"
            id="password"
            type="password"
            placeholder="**********"
            onChange={event => setPassword(event.target.value)}
          />
        </div>
        <div className="flex items-center justify-between"> 
          <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline" type="button" onClick = {submit} >
            로그인
          </button>
          <Link href = "/login/Signup">
          <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline" type="button">
            회원가입
          </button>
          </Link>
        </div>
      </form>
    </div>
  );
}