import { MobilePlaylists } from "./MobilePlaylists";
import { WebPlaylists } from "./WebPlaylists";

export function Left(){

    return(

        <div className="bg-[#1C1D21]">

            <WebPlaylists />
            {/* <MobilePlaylists /> */}

        </div>
    )
}