import { currentPlayback, songs } from "../Data/SpotifyData"
import albumCover from "../Assets/album-cover.jpg"
import { FaMobileAlt } from "react-icons/fa";
import { IoMdPlay } from "react-icons/io";
import { FaPause } from "react-icons/fa6";



export function MobilePlayer({

    isPlaying,
    setIsPlaying,
    setIsFSCard,
    currentSongObj
})

{


    // let iconStyle = "text-3xl, text-white"


    return(

    //  Root div
    <div className={`lg:hidden fixed bottom-0 left-2 right-2 h-20 m-2 
        rounded-xl flex justify-between `}

    style={{backgroundColor: currentSongObj?.cardColor}}
    onClick={() => setIsFSCard(prev => !prev)}
    >


        {/*  Left Part */}
        <div className="h-full flex gap-2 items-center">

            {/*  Image Container */}
            <div className="flex items-center pl-2">

                <img src={albumCover} className="
                w-14 h-14 rounded-xl"/>
                

            </div>


            {/*  Song Details Container */}
            <div className="flex flex-col">

                <p className="font-semibold">Dracula - JENNIE REMIX</p>
                <p className="font-normal">Tame Impala, JENNIE</p>

            </div>


        </div>

        {/*  Right part */}
        <div className="flex gap-5 items-center mr-6">

            {/* <FaMobileAlt 
            className= "text-white text-3xl"
            
            /> */}

            {!isPlaying && 
            <IoMdPlay 
            className="text-white text-3xl"
            onClick={() => setIsPlaying(prev => !prev)}
            /> }

            { isPlaying && 
            <FaPause 
            className="text-3xl text-white"
            onClick={() => setIsPlaying(prev=> !prev)}
            
            /> }

            


        </div>


    </div>


    )

   


}