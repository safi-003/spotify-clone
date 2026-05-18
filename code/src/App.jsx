import { ProfileCard } from "./Profile_Card"
import { Routes, Route } from "react-router-dom";
import {Bento} from "./Bento.jsx";
import { Left } from "./Spotify/Home/Left.jsx";
import {Top} from "./Spotify/Home/Top.jsx";


function App() {


  return (

        <Routes>

            <Route path="/" element={<ProfileCard />} />
            <Route path="/bento" element={<Bento />} />
            <Route path="/left" element={<Left />} />
            <Route path="/top" element={<Top />} />


        </Routes>

  )
}

export default App
