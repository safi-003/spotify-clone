    import { Center } from "./Center";
    import { useState, useRef, useEffect } from "react";
    import { Left } from "./Left/Left";
    import { Player } from "./Playback/Player";
    import { Top } from "./Top";

    export function Home(){


        let [leftWidth, setLeftWidth] = useState(280)
        let isDragging = useRef(false)


        let mouseDown = () => {

            console.log("Mouse is down")

            isDragging.current = true
        }


        useEffect(() => {

            let mouseMoving = (e) => {

                console.log("Mouse is moving")

                if(!isDragging.current) return

                let newWidth = e.clientX  // This is the width by dragging the slider

                // Width shouldn't be less than 120 and shouldn't be more than 320

                setLeftWidth(Math.max(150, Math.min(400, newWidth)))

            }

            let mouseStopped = () => {

                console.log("mouse stopped")

                isDragging.current = false;

            }


            window.addEventListener("mousemove", mouseMoving)
            window.addEventListener("mouseup", mouseStopped)


            //  This is a cleanup because suppose if comp is removed, then these listeners will still exist

            return () => {
            window.removeEventListener("mousemove", mouseMoving);
            window.removeEventListener("mouseup", mouseStopped);
        }


        }, [])


        
        return(

            <div className="bg-black w-screen h-screen overflow-hidden flex flex-col gap-2 p-2">
            
                <Top />

                
                {/*  Container holding LEFT and CENTER components to be rendered in screen */}
                <div className="flex gap-1 flex-1 min-h-0">

                    

                    {/*  Left container  */}
                    <div className="overflow-y-auto rounded-lg hidden md:block"
                         style={{ width: `${leftWidth}px` }}>

                        <Left />

                    </div>



                    {/*  Slider for left container to adjust WIDTH  */}
                    <div onMouseDown={mouseDown} className="w-2 hover:bg-white cursor-col-resize">
                    </div>




                    {/* Center container */}
                    <div className="flex-1 min-w-0 overflow-y-auto border-r-4 rounded-lg">

                        <Center />

                    </div>


                </div>
                
                
                <Player />
                
            
            </div>
        )
    }