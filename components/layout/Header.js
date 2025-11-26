import { onAuthStateChanged,signOut } from "firebase/auth";
import auth from '../../net/auth';
import { useEffect,useState } from "react";
import Link from 'next/Link';
import { useRouter } from "next/router";

export default function Header() {
  const router = useRouter();
  const [user, setUser] = useState(null);
    useEffect(()=>{
        onAuthStateChanged(auth, user =>{
            setUser(user);
        });
    },[])
  return (
    <header>
      <nav className="flex justify-between items-center mb-1">
        <div className="flex justify-start mx-5">
          <Link href="/">
            <span className={router.pathname === "/" ? "active" : ""}>
              <img src="/helper.jpg" width="55">
              </img>
            </span>
          </Link>
        </div>
        <div className="flex text-slate-600 text-2xl justify-center gap-14">
          <Link href="/board/board">
            <span className={router.pathname === "/board/board" ? "active bold" : "bold"}>
              board
            </span>
          </Link>
          <Link href="/make/make">
            <span className={router.pathname === "/make/make" ? "active bold" : "bold"}>
              make
            </span>
          </Link>
        </div>
        <div className="flex justify-end mr-5">
        {user &&<button onClick={()=>signOut(auth)}>로그아웃</button>}
        {!user && <Link href="/login/login">
                <button>로그인</button>
                </Link>}
        </div>
      </nav>
      <style jsx>{`
        nav {
          color: rgb(100 116 139);
          padding-top: 5px;
          padding-bottom: 5px;
          box-shadow: 0px 5px 4px rgba(0, 0, 0, 0.1);
        }
        .active {
          color: grey;
        }
        .flex, .flex span {
          font-weight: bold;
        }
      `}</style>
    </header>
  );
}