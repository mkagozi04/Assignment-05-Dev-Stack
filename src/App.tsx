import { Suspense } from "react";
import Banner from "./components/Banner/Banner";
import Navbar from "./components/Navbar/Navbar";
import Technologies from "./components/Technologies/Technologies";
import type { ITechnology } from "./type";
import { Bounce, ToastContainer } from "react-toastify";

const technologiesPromise = async (): Promise<ITechnology[]> => {
  const res = await fetch("/technologiesData.json");
  const data = await res.json();
  return data;
};

function App() {
  return (
    <>
      <Navbar></Navbar>
      <Banner></Banner>
      <Suspense fallback={<p>Loading!!!!!</p>}>
        <Technologies
          technologiesPromise={technologiesPromise()}
        ></Technologies>
      </Suspense>
      <ToastContainer
        position="top-center"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
        transition={Bounce}
      />
    </>
  );
}

export default App;
