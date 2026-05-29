import albumCover from "../Assets/album-cover.jpg"
import { FaAngleDown } from "react-icons/fa";
import { FaEllipsisH } from "react-icons/fa";
import { FaMusic } from "react-icons/fa";
import { FaRegThumbsUp } from "react-icons/fa";
import { MdSkipPrevious } from "react-icons/md";
import { IoMdPlay } from "react-icons/io";
import { FaPause } from "react-icons/fa6";
import { MdSkipNext } from "react-icons/md";
import { RxLoop } from "react-icons/rx";


export function MobileCard({

    currentSongObj,
    setIsFSCard,
    songDuration,
    songProgress,
    setSongProgress,
    audioRef,
    calculateTime,
    isPlaying,
    setIsPlaying

}){

     
    return(

        // Root div
        <div 
        style={{backgroundColor: currentSongObj?.cardColor}}
        className="w-full h-screen bg-linear-to-b from-[${bg}] to-black flex flex-col gap-2 px-6 text-white"
        >

            {/*  Top container  */}
            <div className="flex justify-between mx-3 pt-10">

                {/*  Minimize icon  */}
                <FaAngleDown className="text-3xl text-white"
                onClick={() => setIsFSCard(prev => !prev)}/>

                <h2 className="text-white">Playing Song</h2>

                <FaEllipsisH className="text-3xl text-white"/>

            </div>


            {/*  Image Container */}
            <div className={`flex justify-between pt-5 flex-col gap-6`}>

            
                {/*  Image  */}

                <img src={albumCover} 
                className="h-80 w-full" />
                

                {/*  Music Icon  */}
                <FaMusic className="text-white text-3xl"/>



            </div>


            {/*  Bottom Container */}
            <div className="flex flex-col gap-4 text-white mt-4">

                {/*  Song Details part */}
                <div className="flex gap-3 justify-between">

                    {/* Singer Details */}
                    <div>
                        <h3 className="font-semibold text-2xl">Dracula - JENNIE Remix</h3>
                        <p className="font-extralight">Tame Impala, JENNIE</p>

                    </div>


                    {/*  Like icon container  */}
                    <div>

                        <FaRegThumbsUp  className="text-white text-3xl"/>
                    </div>


                </div>

                
                {/* slider and time */}
                <div className="flex justify-between gap-2.5 text-white "> 
                        
                            {/*   Song Progress  */}
                            <div>

                                <span>{calculateTime(songProgress)}</span>

                            </div>


                            {/*  Song Duration Slider  */}

                            <div>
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
                            
                                // This css class adds SPOTIFY STYLING - check APP.CSS to get more info
                                className= "center-slider"

                                /> ) }

                            </div>
                            

                            {/*  Song Total Duration  */}
                            <div>

                                <span>{calculateTime(songDuration)}</span>

                            </div>                        

                </div>



                {/*  controls */}
                <div className="flex justify-center w-full gap-5">


                            {/*  Previous icon  */}
                            <MdSkipPrevious className="text-5xl text-white"/>
                            
                            {/*  Play and pause button container  */}
                            <div className="bg-white w-12 h-12 rounded-full flex items-center justify-center">

                                {/*  Play icon  */}
                                {isPlaying == false && 
                                
                                <IoMdPlay 
                                className="ml-1 text-4xl text-black"
                                onClick={() => setIsPlaying(prev=> !prev)} 
                               
                               /> }

                                {/*  Pause icon  */}
                                {isPlaying && 
                                
                                <FaPause 
                                className="text-4xl text-black"
                                onClick={() => setIsPlaying(prev=> !prev)}
                                /> }

                            </div>


                            {/* Next icon */}
                            <MdSkipNext className="text-5xl text-white"/>


                </div> 
                

                  

            </div>



        </div>
    )
}