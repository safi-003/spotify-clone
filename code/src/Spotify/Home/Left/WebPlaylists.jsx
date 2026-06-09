import { playlists, recentPlaylist } from "../Data/SpotifyData"

export function WebPlaylists(){

// This panel has 2 things: 
// First it displays the recent playlists 
// then it displays all the available playlists (not on mobile)

// Object.entries(playlists).map(([id, playlist]) => console.log(playlist.songIds))

console.log("In web")


return(

    <div className="hidden lg:block p-3 w-60 h-screen hide-scrollbar">
    

    {/* render only the recent playlists  */}
    <div className="">

        <h2 className="text-white font-bold text-2xl pb-3">Recents</h2>

        {
    Object.entries(recentPlaylist).length > 0 ? (

        <div>

            {Object.entries(playlists).map(([id, playlist]) => {

                // console.log(playlist)

                if(playlist.id != recentPlaylist.playlistId) return null;
            
            return (

                        <div key={playlist.id} className=" pb-4">

                            <h2 className="font-title text-white truncate">
                                {playlist.name}
                            </h2>

                            <p className="text-zinc-600">
                                {playlist.songIds?.length || 0} songs
                            </p>

                        </div>

                    ) }
                
            )}

        </div>

    ) : null
}
    </div>

    {/* render all the playlists */}
    <div >

        <h2 className="text-white font-bold pb-3 text-2xl">Playlists</h2>

        {Object.entries(playlists).length > 0 ? (

            <div className="flex flex-col gap-3 text-white">
            
            {Object.values(playlists).map((playlist, i) => (

                
                    <div>

                    <h2 className="font-title truncate">{playlist.name}</h2>
                    <p className="text-zinc-600">{playlist.songIds.length} songs</p>

                    </div>
                
            ))}  

            </div>         

        ) : null}

    </div>

        
    </div>

    )

    
}