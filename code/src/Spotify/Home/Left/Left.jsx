import { MobilePlaylists } from "./MobilePlaylists";
import { WebPlaylists } from "./WebPlaylists";

export function Left(){

    return(

        <div>

            <WebPlaylists />
            <MobilePlaylists />

        </div>
    )
}