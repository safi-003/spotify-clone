import { FaEllipsis } from "react-icons/fa6";
import { FaAngleLeft } from "react-icons/fa6";
import { FaAngleRight } from "react-icons/fa6";
import { FaHouse } from "react-icons/fa6";
import { FaSearch } from "react-icons/fa";
import { FaFolderPlus } from "react-icons/fa";
import { FaBell } from "react-icons/fa";
import { FaUsers } from "react-icons/fa";
import { FaUser } from "react-icons/fa";
import { FaMinus } from "react-icons/fa";
import { FaExpandAlt } from "react-icons/fa";
import { FaX } from "react-icons/fa6";

// This is the top bar of SPOTIFY and is only visible in web





export function Top(){

    console.log("Top rendered")


    return(

        <div className="hidden lg:flex items-center justify-between bg-black h-20 w-full">


        {/*  LEFT part */}
            <div className="flex gap-3 items-center ml-5 w-1/3">

                    {/*  3 dot icons  */}
                    <div>
                        <FaEllipsis className="text-white text-2xl"/>
                    </div>


                    {/*  Handles  */}

                    <div className="flex">

                        {/*  Left handle */}
                        <FaAngleLeft className="text-white text-2xl"/>

                        {/*  Right handle */}
                        <FaAngleRight  className="text-white text-2xl"/>

                    </div>

            </div>



        {/*  Center part */}
            <div className="flex gap-3 w-screen justify-center w-1/3">


                    {/* Home Icon */}
                    <div className="bg-[#312F2F] rounded-full p-3">

                        <FaHouse className="text-white text-2xl"/>

                    </div>


                    {/* Search bar */}
                    <div className="flex justify-between bg-[#312F2F] rounded-full p-3 items-center w-[600px]">


                            {/*  Left part of Search Bar  */}
                            <div className="flex justify-start gap-3 items-center">

                                {/*  Search Icon  */}
                                <div>
                                    <FaSearch  className="text-gray-300"/>
                                </div>


                                {/*  Text  */}
                                <h2 className="text-gray-300">
                                    What do you want to play
                                </h2>


                            </div>



                            {/*  Right part of search bar  */}
                            <div className="flex gap-3 justify-end items-center">


                                    {/*  Separator  */}
                                    <div className="text-white">
                                        |
                                    </div>


                                    {/*  Collections icon  */}
                                    <div>
                                        <FaFolderPlus  className="text-gray-300"/>
                                    </div>


                                    {/*  User Profile Icon  */}
                                    <div>
                                        <FaUser className="text-gray-300"/>
                                    </div>

                            </div>



                    </div>

            </div>




        {/*  Right part  */}
            <div className="flex w-1/3 justify-around">

                {/*  Left part of Right  */}
                <div className="flex gap-2">

                        {/*  Bell Icon  */}
                        <div className="cursor-pointer hover:bg-zinc-600 rounded-full p-3">
                            <FaBell className="text-white text-xl"/>
                        </div>

                        {/*  User group  */}
                        <div className="cursor-pointer hover:bg-zinc-600 rounded-full p-3">
                            <FaUsers className="text-white text-xl"/>
                        </div>

                        {/*  User Profile  */}
                        <div className="cursor-pointer hover:bg-green-500 rounded-full p-3">
                            <FaUser className="text-white text-xl"/>
                        </div>

                </div>


                {/*  Right part of Right  */}
                <div className="flex gap-2">

                    {/*  Minimize icon  */}
                    <div className="cursor-pointer hover:bg-zinc-600 rounded-full p-3">
                        <FaMinus className="text-white text-xl"/>
                    </div>

                    {/*  Maximize icon  */}
                    <div className="cursor-pointer hover:bg-zinc-600 rounded-full p-3">
                        <FaExpandAlt className="text-white text-xl"/>
                    </div>

                    {/*  Exit icon  */}
                    <div className="cursor-pointer hover:bg-red-700 rounded-full p-3">
                        <FaX className="text-white text-xl"/>
                    </div>

                </div>


            </div>


        </div>
    )

}