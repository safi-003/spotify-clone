import { playlists, recentPlaylist } from "../Data/SpotifyData"

export function MobilePlaylists(){

    console.log("In mobile")


    return(

        <div className="lg:hidden p-3 bg-black w-20 h-screen">

              {/* render only the recent playlists  */}
                <div className="">

                    <h2 className="text-white font-bold">Recents</h2>
            
                    {Object.entries(recentPlaylist).length > 0 ? (
                        
                        <div className="flex flex-col gap-3 text-white">
            
                        {Object.entries(playlists).map(([key, playlist]) => (
            
                                <div>
                                    {playlist.id == recentPlaylist.playlistId ? (
            
                                <div key={playlist.id}>
            
                                <h2 className="font-title truncate">{playlist.name}</h2>
                                <p className="text-zinc-600">{playlist.songIds?.length || 0} songs</p>
            
                                </div>
            
                                    ) : null}
            
                                </div>
                        ))}
            
                        </div>
                    ) : null}
                </div>


        </div>
    )
}