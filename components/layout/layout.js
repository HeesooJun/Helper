import Footer from "./Footer";
import NavBar from "./Header";

export default function Layout({ children }) {
  return (
    <>
      <NavBar></NavBar>
      <div>{children}</div>
      <Footer></Footer>
    </>
  );
}
