import {MobilePlayer} from "./MobilePlayer.jsx";
import {WebPlayer} from "./WebPlayer.jsx";
import { useEffect, useState , useRef} from "react";
import { songs, currentPlayback } from "../Data/SpotifyData.js";
import song from "../Assets/song.mp3"
import { MobileCard } from "./MobileCard.jsx";


export function Player(){

    let audioRef = useRef(null);

     let [songDuration, setSongDuration] = useState(null);
    let [songProgress, setSongProgress] = useState(0);
    
    let [isPlaying, setIsPlaying] = useState(false)

    let [volume, setVolume] = useState(0.5);
    let [isMute, setIsMute] = useState(false);
    let [prevVolume, setPrevVolume] = useState(0.5);

    let [IsfullScreen, setIsFullScreen] = useState(false);

    let [isFSCard, setIsFSCard] = useState(false);

    let [currentSongObj, setCurrentSongObj] = useState({});

    
    useEffect(() => {

        setCurrentSongObj(songs[currentPlayback.songId])

    }, [])


    useEffect(() => {
    
            // if currently playing then pause
            if(isPlaying){
    
                audioRef.current.play();
    
            // if pause then play
            } else {
    
                audioRef.current.pause();
            }

        
        }, [isPlaying])


       // used to calculate song time from the song duration and its time
      let calculateTime = (time) => {

        if(isNaN(time) || time == undefined) return "0:00"


        let mins = Math.floor(time / 60);

        let secs = Math.floor(time % 60);

        return `${mins}:${secs.toString().padStart(2, "0")}`
    }
    
    
        


    return(

        <div>


            {/*  Audio loaded up (it will be invisible) */}
                        <audio loop
                        
                        src={song} 
                        ref={audioRef}
                        
                        onLoadedMetadata = {() => {
            
                            let time = audioRef.current.duration
                            setSongDuration(time)
            
                            console.log(time)
                        }} 
                        
                        // this EVENT will update the useState variable whenever song changes (like song playing). 
                        // Because of this the song progress can be seen
                        onTimeUpdate={() => {
            
                            setSongProgress(audioRef.current.currentTime)
                        
                            }
                        }
                        
                        >
            
                        </audio>


            {!isFSCard && <MobilePlayer 
            
            audioRef={audioRef}
            isPlaying={isPlaying}
            setIsPlaying={setIsPlaying}
            setIsFSCard={setIsFSCard}
            currentSongObj={currentSongObj}
            
            /> }
            
            <WebPlayer 
            
            audioRef={audioRef}
            songDuration={songDuration}
            setSongDuration={setSongDuration}
            songProgress={songProgress}
            setSongProgress={setSongProgress}
            isPlaying={isPlaying}
            setIsPlaying={setIsPlaying}
            volume={volume}
            setVolume={setVolume}
            isMute={isMute}
            setIsMute={setIsMute}
            prevVolume={prevVolume}
            setPrevVolume={setPrevVolume}
            IsfullScreen={IsfullScreen}
            setIsFullScreen={setIsFullScreen}
            calculateTime={calculateTime}

            />

            {isFSCard && <MobileCard 
            
            audioRef={audioRef}
            currentSongObj={currentSongObj}
            setIsFSCard={setIsFSCard}
            songDuration={songDuration}
            songProgress={songProgress}
            setSongProgress={setSongProgress}
            calculateTime={calculateTime}
            isPlaying={isPlaying}
            setIsPlaying={setIsPlaying}
            
            /> }

        </div>
    )
}