import { playlists, recentPlaylist } from "./Data/SpotifyData"
import {useState, useRef} from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa6";

export function Left(){

    let scrollRef = useRef(null)

    let scrollLeft = () => {

        console.log("Scroll left clicked")

        scrollRef.current.scrollBy({
            behavior: "smooth",
            left: -120
        })

        setTimeout(checkScroll, 200)
    }

    const scrollRight = () => {
        scrollRef.current.scrollBy({
            left: 120,
            behavior: "smooth"
        });

        setTimeout(checkScroll, 200)

    };


// This panel has 2 things:
// First it displays the recent playlists 
// then it displays all the available playlists (not on mobile)

    let [filter, setFilter] = useState("All")
    let [scrollPosition, setScrollPosition] = useState(null);

    let checkScroll = () => {

        console.log("Checking scroll");

        if(!scrollRef.current) return;

        let position = scrollRef.current?.scrollLeft;

       setScrollPosition(position)

        console.log(position)

    }


return(

    <div className="hidden lg:block bg-black w-48 h-screen text-white flex flex-col
    overflow-y-auto cursor-pointer p-5 relative">



        {/* Left Arrow */}
        <button className={` rounded-full absolute p-1 z-50 top-6 left-0 
            ${scrollPosition <= 0 ? "hidden" : "bg-gray-600"}`}
                onClick={scrollLeft}
        >

            <FaChevronLeft />

        </button>


        {/* Filters with scroll */}
        <div className="flex gap-3 overflow-x-auto overflow-hidden mb-2"
        ref={scrollRef} onScroll={checkScroll}
        >



            <div className= {`p-2 rounded-lg ${filter == "All" ? "bg-green-500" : "bg-gray-700"}`}
                 onClick={() => setFilter("All")}>
                <h2 className="text-sm text-white font-bold">All</h2>
            </div>

            <div className={`${filter == "Music" ? "bg-green-500" : "bg-gray-700"} p-2 rounded-lg`}
                 onClick={() => setFilter("Music")}>
                <h2 className="text-sm text-white font-bold ">Music</h2>
            </div>

            <div className={`${filter == "Podcast" ? "bg-green-500" : "bg-gray-700"} p-2 rounded-lg`}
                 onClick={() => setFilter("Podcast")}>
                <h2 className="text-sm text-white font-bold ">Podcast</h2>
            </div>



        </div>

        {/* Right Arrow */}
        <button className={`bg-gray-600 rounded-full absolute p-1 z-50 top-6 right-0 
            ${scrollRef.current &&
        scrollPosition + scrollRef.current.clientWidth >=
        scrollRef.current.scrollWidth - 1 ? "hidden" : "bg-gray-600"}`}
                onClick={scrollRight}
        >

            <FaChevronRight />
        </button>


    {/* render only the recent playlists  */}

        {recentPlaylist?.playlistId ? (


            <div className= "pb-3">

                <h2 className= "mb-5 text-lg text-zinc-400 uppercase">Recently Played</h2>

                {Object.entries(playlists).map(([id, playlist]) =>

                    playlist.id == recentPlaylist.playlistId ? (

                    <div className="hover:bg-gray-700">

                        <h2 className="font-title truncate">{playlist.name}</h2>
                        <p className="text-sm text-gray-400">{playlist.songIds.length} songs</p>

                    </div>

                ) : null)}

            </div>
        ) : null}


    {/* render all the playlists */}

        {Object.entries(playlists).length > 0 ? (

            <div className="flex flex-col gap-3 mt-5">

                <h2 className= "mb-5 text-lg text-zinc-400 uppercase">Your Library</h2>
            
            {Object.values(playlists).map((playlist) => (

                
                    <div className="">

                    <h2 className="font-title truncate">{playlist.name}</h2>
                        <p className="text-sm text-gray-400">{playlist.songIds.length} songs</p>

                    </div>
                
            ))}  

            </div>         

        ) : null}



        
    </div>

    )

    
}