import { useState } from "react";
import Tab from "@/components/Seo";
import Link from "next/Link";
import React from "react";
import { createUserWithEmailAndPassword } from "firebase/auth";
import auth from '../../net/auth';
import Router, { useRouter } from 'next/router'

export default function Signup() {
  const [errorMessage, setErrorMessage] = useState("");
  const [ email, setEmail ] = useState('');
  const [password, setPassword ] = useState ('');
  const { pathname } = useRouter();
  const submit = () => {
    createUserWithEmailAndPassword( auth, email, password )
      .then( ()=> {
        alert('회원가입 성공');
        window.location.replace("./login");})
      .catch( () => alert( '회원가입에 실패했습니다'));
  }

  function handleSubmit(event) {
    event.preventDefault();

    // Submit form data
  }

  return (
    <div className="flex flex-col justify-center items-center h-screen">
      <Tab title="Signup" />
      <h1 className="text-2xl font-bold mb-4">Create your account</h1>
      <form className="bg-white shadow-md rounded px-16 pt-12 pb-12 mb-8" onSubmit={handleSubmit}>
        {errorMessage && <p className="text-red-500 mb-4">{errorMessage}</p>}
        <div className="mb-5">
          <label className="block text-gray-700 font-bold mb-2" htmlFor="name">
            Email
          </label>
          <input
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            id="email"
            type="email"
            placeholder="example@example.com"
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
        <div className="flex items-center justify-center">
          <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-6 rounded focus:outline-none focus:shadow-outline" type="submit" onClick = {submit}>
            확인           
          </button>
        </div>
      </form>
      <p className="text-gray-700 text-base">
        이미 계정이 있으신가요?{" "}
        <Link href="/login/login">
          <span className="text-blue-500 hover:text-blue-800">
          로그인.
          </span>
        </Link>
      </p>
    </div>

  );

  
}