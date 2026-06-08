import { ProfileCard } from "./Profile_Card"
import { Routes, Route } from "react-router-dom";
import {Bento} from "./Bento.jsx";
import { Left } from "./Spotify/Home/Left/Left.jsx";
import {Top} from "./Spotify/Home/Top.jsx";
import { Player } from "./Spotify/Home/Playback/Player.jsx";
import { Center } from "./Spotify/Home/Center.jsx";
import { Home } from "./Spotify/Home/Home.jsx";


function App() {


  return (

        <Routes>

            <Route path="/" element={<ProfileCard />} />
            <Route path="/bento" element={<Bento />} />

            <Route path="/left" element={<Left />} />
            <Route path="/top" element={<Top />} />
            <Route path="/player" element={<Player />}/>
            <Route path="/center" element={<Center />} />


            <Route path="/home" element={<Home />} />




        </Routes>

  )
}

export default App
