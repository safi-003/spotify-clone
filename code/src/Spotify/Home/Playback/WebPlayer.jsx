import albumcover from "../Assets/album-cover.jpg"
import { SlLike } from "react-icons/sl";
import { CiShuffle } from "react-icons/ci";
import { MdSkipPrevious } from "react-icons/md";
import { IoMdPlay } from "react-icons/io";
import { FaPause } from "react-icons/fa6";
import { MdSkipNext } from "react-icons/md";
import { RxLoop } from "react-icons/rx";
import { useEffect, useRef, useState } from "react";
import { FaMusic } from "react-icons/fa";
import { FaBars } from "react-icons/fa";
import { FaMobileAlt } from "react-icons/fa";
import { FaVolumeHigh } from "react-icons/fa6";
import { FaVolumeXmark } from "react-icons/fa6";
import { FaExpand } from "react-icons/fa6";
import { FaCompress } from "react-icons/fa";


export function WebPlayer({

            audioRef,
            songDuration,
            songProgress,
            setSongProgress,
            isPlaying,
            setIsPlaying,
            volume,
            setVolume,
            isMute,
            setIsMute,
            prevVolume,
            setPrevVolume,
            IsfullScreen,
            setIsFullScreen,
            calculateTime
})

{

    const iconStyle = "text-white text-3xl"

   


    

   
    useEffect(() => {

        console.log(songProgress)

    }, [songProgress])

    // fires when volume changes
    useEffect(() => {

       // if MUTE IS TRUE then lower the volume
       if(isMute) {
       
        // store current volume in a variable
        setPrevVolume(volume);
        setVolume(0);
        audioRef.current.volume = 0;

       }


       // if MUTE IS FALSE then resume the volume
       if(!isMute) {

        // populate volume with previous volume
        setVolume(prevVolume)
        audioRef.current.volume = prevVolume

       }
    }, [isMute])


    let toggleFullScreen = () => {

        if(!IsfullScreen){

            document.documentElement.requestFullscreen();
            setIsFullScreen(true)

        } else {
            
            document.exitFullscreen();
            setIsFullScreen(false)

        }
    }

    console.log(isPlaying)
    
    return(

        // Root div
        <div className="hidden lg:flex bg-black w-screen h-20 fixed bottom-0 left-0 items-center justify-between">


                {/*  Left part  */}
                <div className="flex gap-3 items-center p-3">

                    {/* Album image */}
                    <div>

                        <img src={albumcover}
                        className="w-14 h-14"
                        />

                    </div>


                    {/* Album and Singer Name */}
                    <div className="text-white">
                        <h1>Tame Impala - Dracula</h1>
                        <p>JENNIE</p>
                    </div>


                    {/* Like icon */}
                    <div className="">
                        <SlLike className="text-white hover:bg-green-600"/>
                    </div>

                </div>


                {/* center part */}
                <div className="flex flex-col items-center">    

                    {/* This part is divided in 2 parts - top part which has the controls and bottom part which has slider */}

                        {/*  Top part - controls */}
                        <div className="flex items-center gap-5">

                            {/*  Shuffle icon */}
                            <CiShuffle className={iconStyle}/>

                            {/*  Previous icon  */}
                            <MdSkipPrevious className={iconStyle}/>
                            
                            {/*  Play and pause button container  */}
                            <div className="bg-white w-7 h-7 rounded-full flex items-center justify-center">

                                {/*  Play icon  */}
                                {isPlaying == false && 
                                
                                <IoMdPlay 
                                className="ml-1 text-xl"
                                onClick={() => setIsPlaying(prev=> !prev)} 
                               
                               /> }

                                {/*  Pause icon  */}
                                {isPlaying && 
                                
                                <FaPause 
                                className="text-xl"
                                onClick={() => setIsPlaying(prev=> !prev)}
                                /> }

                            </div>


                            {/* Next icon */}
                            <MdSkipNext className={iconStyle}/>

                            {/*  Loop icon  */}
                            <RxLoop className={`text-white text-2xl`}/>


                        </div>


                        {/*  Bottom part - slider and time */}
                        <div className="flex text-white gap-2"> 
                        
                            {/*   Song Progress  */}
                            <span>{calculateTime(songProgress)}</span>

                            {/*  Song Duration Slider  */}

                            {songDuration > 0 && (
                            
                            <input 
                            
                            type="range"
                            min= "0"
                            max={songDuration}
                            value={songProgress}

                            // when slider is moved, then song should sync with it
                            onChange={(e) => {
                                
                                let newTime = Number(e.target.value)

                                audioRef.current.currentTime = newTime

                                setSongProgress(newTime)
                            
                                }
                            }
                        
                            className= "center-slider"

                            /> )
                            }
                            

                            {/*  Song Total Duration  */}
                            <span>{calculateTime(songDuration)}</span>                        

                        </div>

                </div>


                {/* Right part */}
                <div className="flex items-center gap-5 p-5">

                    {/*  Lyrics icon  */}
                    <FaMusic className="text-white"/>


                    {/*  Queue icon  */}
                    <FaBars className="text-white"/>


                    {/*  Device icon  */}
                    <FaMobileAlt className="text-white"/>

                
                    {/*  Volume container  */}
                    <div>

                    
                        {/*  Volume icon  */}
                        {isMute == false && <FaVolumeHigh 
                        
                        className="text-white"
                        onClick={() => setIsMute(prev => !prev)}
                        
                        />}

                        {/*   Volume Mute icon  */}
                        {isMute && <FaVolumeXmark 
                        
                        className="text-white"
                        onClick={() => setIsMute(prev => !prev)}
                        
                        /> }

                    </div>


                    {/*   Volume slider   */}
                    <input type="range"
                    
                    value={volume}
                    min={0}
                    max={1}
                    step={0.01}
                    onChange={(e) => {

                        let vol = Number(e.target.value)
                        
                        setVolume(vol)
                    
                        audioRef.current.volume = vol
                    }
                    
                    
                    }
                    className="right-slider accent-green-400"

                    />

                    {/*  Full and Exit Screen Tomorrow */}


                    <div>                                                                                                                                                               

                        {/*   Full Screen icon   */}

                        { !IsfullScreen && 
                        
                        <FaExpand className="text-white"
                        
                        onClick={toggleFullScreen}
                        /> }

                        {/* Exit Screen Icon */}

                        { IsfullScreen && 
                        <FaCompress className="text-white"

                        onClick={toggleFullScreen} /> }

                    </div>


                </div>


        </div>
    )
}