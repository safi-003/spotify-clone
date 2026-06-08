import { Center } from "./Center";
import { Left } from "./Left/Left";
import { Player } from "./Playback/Player";
import { Top } from "./Top";

export function Home(){

    return(

        <>
         
         <Top />
         <Center />
         <Player />
         <Left />
        
        </>
    )
}