import Layout from "@/components/layout/layout";
import "../styles/globals.css";
import 'tailwindcss/tailwind.css';

export default function App({ Component, pageProps }) {
  return (
    <>
      <Layout>
      <Component {...pageProps}></Component>
      </Layout>
    </>
  );
}
