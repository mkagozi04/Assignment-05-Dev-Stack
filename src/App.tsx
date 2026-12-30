import { Suspense } from "react";
import Banner from "./components/Banner/Banner";
import Navbar from "./components/Navbar/Navbar";
import Technologies from "./components/Technologies/Technologies";
import type { ITechnology } from "./type";

const technologiesPromise = async ():Promise<ITechnology[]> => {
  const res = await fetch("/technologiesData.json");
  const data = await res.json();
  return data;
};

function App() {
  // const technologiesPromise = technologiesFetch();
  return (
    <>
      <Navbar></Navbar>
      <Banner></Banner>
      <Suspense fallback={<p>Loading!!!!!</p>}>
        <Technologies technologiesPromise={technologiesPromise()}></Technologies>
      </Suspense>
    </>
  );
}

export default App;
