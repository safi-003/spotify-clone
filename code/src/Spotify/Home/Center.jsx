import { useEffect, useState, useRef } from "react";
import { PlaylistCovers, artistGroups, generateRandomNum, contentRails, shuffleArray } from "./Data/SpotifyData";
import { FaAngleLeft } from "react-icons/fa";
import { FaAngleRight } from "react-icons/fa";
import { FaPlay } from "react-icons/fa";

export function Center(){

    let [dynamicPlaylists, setDyamicPlaylists] = useState([]);
    let [dynamicRails, setDynamicRails] = useState([]);

    let [arrowsState, setArrowsState] = useState([]);
    let scrollRef = useRef([])


    useEffect(() => {


        // This will load all the playlist covers and the description

            // PLAYLIST COVERS
            let recentPlaylistCovers = []
            
            let getPlaylistCover = () => {

        
                // Storing images to a ARRAY
                let imageArray = Object.values(PlaylistCovers);
            

                // Get a random image from the function
                let randomNum = generateRandomNum(imageArray.length);

                // console.log("Playlist cover : " + "length is " + imageArray.length + "random number generated is " + randomNum)

                while(recentPlaylistCovers.includes(randomNum)){

                    randomNum = generateRandomNum(imageArray.length);
                }


                // If the length of previous images equals the limit which is 15 then remove the first image
                if(recentPlaylistCovers.length > 7) recentPlaylistCovers.shift();

                // add the current image to the RECENTLYUSED array
                recentPlaylistCovers.push(randomNum)

                return imageArray[randomNum];
            }

            // console.log(recentPlaylistCovers)


            // ARTIST GROUPS
            let recentAG = []

            let getArtistGroup = () => {

                let randomNum = generateRandomNum(33)

                // console.log("Artist group length is 33 " + "random number generated is " + randomNum)

                // if its already present in the RECENTS then generate it again
                while(recentAG.includes(randomNum)){

                    randomNum = generateRandomNum(33)
                }

                // If the length of previous playlist equals the limit which is 15 then remove the first playlist
                if(recentAG.length > 15) recentAG.shift();

                // add the current description to the RECENTLYUSED array
                recentAG.push(randomNum) 

                return artistGroups[randomNum]

            }

            // console.log(recentAG)


            const generatedPlaylists = [];

            for(let i = 0; i < 45; i++){

                generatedPlaylists.push({

                    id: i + 1,

                    cover: getPlaylistCover(),

                    artists: getArtistGroup()

                });

            }



            // Shuffling the playlists
            const shuffled = shuffleArray(generatedPlaylists)

            // console.log(shuffled)

            setDyamicPlaylists(shuffled)
            
            

            // Shuffling the content rails
            const rails = shuffleArray(contentRails);

            // console.log(rails)

            setDynamicRails(rails);



             // Setting the arrows State
            let state = rails.map(() => ({

                leftArrow: false,
                rightArrow: true
            }))

            setArrowsState(state);


}, [])



    // This method is used to scroll and also hide/unhide arrows and alternate arrows based on the position
    let arrowClicked = (clickType, idx) => {

        console.log(clickType)


        // Here we have to do 3 things
        // 1. First scroll
        // 2. Second is to unhide the alternate arrow
        // 3. Third is to check if the client width (visible portion) has reached the end of scroll width (entire)
              // if yes then hide the arrow


        if(clickType == "left"){

            // Scroll 
            scrollRef.current[idx].scrollLeft -= 200


            // Unhide the alternate arrow
            if(arrowsState[idx].rightArrow == false){

                setArrowsState(prev => {
              
                let old = [...prev]

                old[idx].rightArrow = true

                return old;

                })

            }
            

            // Hide LEFT arrow if left end is reached
            if(scrollRef.current[idx].scrollLeft == 0){

                setArrowsState(prev => {

                    let old = [...prev];

                    old[idx].leftArrow = false;

                    return old;

                })
            }


        } else {

            // Scroll
            scrollRef.current[idx].scrollLeft += 200


            console.log(arrowsState[idx].leftArrow)

            // Unhide alternate arrow, if its hidden
            if(arrowsState[idx].leftArrow == false){


                setArrowsState(prev => {

                    let old = [...prev]

                    old[idx] = {

                        ...old[idx],

                        leftArrow: true
                    }

                    return old;
                
                })

            }
            


            // Hide RIGHT arrow if right end is reached
            if(scrollRef.current[idx].scrollLeft == scrollRef.current[idx].scrollLeftMax){

                console.log("Right end reached");


                setArrowsState(prev => {
                    
                    let old = [...prev];

                    old[idx].rightArrow = false

                    return old;
                })
            }


        }

    }




return(

<div className={`bg-[#1C1D21] text-white overflow-y-auto h-full`} >

    {dynamicRails?.map((rail, rIndex) => {

            // Logic to calculate number of playlists to display in each CONTENT RAIL
            
            let PlaylistsPerRail = Math.ceil(dynamicPlaylists.length / dynamicRails.length)
            
            let start = rIndex * PlaylistsPerRail;

            let end = start + PlaylistsPerRail;

            let railPlaylists = dynamicPlaylists.slice(start, end);
           
            
        return (

            //   CONTENT RAIL CONTAINER
            <div key={rIndex} 
            className="p-4 md:px-5 md:py-6">

                

                {/* Title of CONTENT RAIL */}
                {Object.entries(rail).map(([key, value]) => (


                    // Top Title : Light Font
                    key == "top" ? (
                    
                        <h2

                        key={key} 
                        className="font-light text-xl">
                        
                            {value}
                        
                        </h2>
                    ) 

                    // Bottom Title : Bold Font
                    : (

                        <h3 
                        key={key}
                        className="font-bold text-2xl md:text-3xl">
                            
                            {value}
                            
                        </h3>
                    )


                )) }

                {/* RELATIVE container - the BLACK STRIP and the ARROWS will postion based on this container positon */}
                <div className="relative">

                    {/*  BLACK LEFT strip  */}
                    {arrowsState[rIndex].leftArrow && (
                        
                        <>
                            <div className="

                            hidden
                            md:block

                            absolute
                            z-50

                            top-0
                            left-0
                            h-full
                
                            w-20

                            bg-gradient-to-r
                           from-black
                            to-transparent"
                                    
                            />

                            {/* Left Arrow */}
                            <div className="hidden md:flex w-10 h-10 rounded-full bg-black absolute z-50 left-3 bottom-1/2 justify-center items-center">

                                <FaAngleLeft className="
                                text-white text-3xl font-light"
                                
                                onClick={() => arrowClicked("left", rIndex)}/>

                            </div>

                        </>
     
                        ) }




                    {/*  Actual PARENT CONTAINER containing all the PLAYLISTS CONTAINERS rendered inside the CONTENT RAIL CONTAINER */}
                    <div className="flex gap-2 md:gap-4 overflow-x-auto py-2"
                          ref={(e) => scrollRef.current[rIndex] = e}>
      
                    
                        {railPlaylists.map((playlist) => (

                            // Each individual playlist container (the card with image, bottom text and play btn)
                            <div key={playlist.id}
                            className="w-30 md:w-60 shrink-0 relative group z-0">

                                <img 
                                className="w-full rounded-md aspect-square "
                                src={playlist.cover.default} />

                                <h2 
                                className="line-clamp-2 mt-2 text-zinc-400 text-sm">

                                    {playlist.artists}
                                
                                </h2>


                                {/*  Green PLAY button */}
                                <div 
                                className="w-14 h-14 rounded-full bg-green-400 flex justify-center items-center
                                absolute bottom-16 right-3 opacity-0 group-hover:opacity-100"
                                
                            
                                >
                                    
                                    
                                    <FaPlay className="text-black ml-0.5 text-xl"/>
                                
                                
                                </div>


                            </div>

                        
                        ))}
                    


                    </div>


                     {/*  BLACK RIGHT strip  */}
                     {arrowsState[rIndex].rightArrow && (
                        
                        <>
                            
                            <div className="

                            hidden
                            md:block

                            absolute
                            top-0
                            right-0
                            h-full
        
                            w-30

                            bg-gradient-to-l
                        from-black
                            to-transparent"

                            />

                            {/* Right Arrow */}
                            <div className="hidden md:flex w-10 h-10 rounded-full bg-black absolute right-3 bottom-1/2 justify-center items-center">

                                <FaAngleRight className="
                                text-white absolute text-3xl font-light z-50"
                                
                                onClick={() => arrowClicked("right", rIndex)}/>

                            </div>
                                
                        
                        </>
                    
                    )  }

                </div>    

             </div>

        )
        
        
        })}


    </div>
)

}   