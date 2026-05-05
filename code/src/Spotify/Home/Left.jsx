import { playlists, recentPlaylist, currentPlayback } from "./Data/SpotifyData"


export function Left(){

    return(

    <div >
d
    {/* render all the playlists */}
    <div className="hidden lg:block">

        {Object.entries(playlists).length > 0 ? (

            <div className="flex flex-col">
            
            {Object.values(playlists).map((playlist, i) => (

                
                    {playlist.name}
                
                
            ))}  

            </div>         

        ) : null}

    </div>

        
    </div>

    )

    
}