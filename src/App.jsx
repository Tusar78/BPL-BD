import axios from "axios";
import "./App.css";
import Hero from "./Components/Hero/Hero";
import Navbar from "./Components/Navbar/Navbar";
import Players from "./Components/Players/Players";
import { Suspense } from "react";
import Footer from "./Components/Footer/Footer";

const App = () => {
  const playersJSON = axios.get("players.json");
//   const navItems = [
//   {
//     id: 1,
//     name: "Home",
//     path: "/",
//   },
//   {
//     id: 2,
//     name: "Fixture",
//     path: "/fixture",
//   },
//   {
//     id: 3,
//     name: "Teams",
//     path: "/teams",
//   },
//   {
//     id: 4,
//     name: "Schedules",
//     path: "/schedules",
//   },
// ];

  return (
    <div>
      <Navbar />
      <Hero />
      <Suspense
        fallback={<span className="loading loading-bars loading-lg"></span>}
      >
        <Players playersJSON={playersJSON} />
      </Suspense>
      <Footer />
    </div>
  );
};

export default App;
