export function Bento(){


    return (

        <>
        {/* <h1>Bento</h1> */}

        <div className="min-h-screen flex justify-center items-center bg-[#96C8ff]">

        <div className="grid grid-cols-4 auto-rows-[80px] gap-5 w-3xl bg-black p-4">

            {/*Burger card*/}
            <div className="
            bg-[#ff9900] row-span-2 rounded-3xl flex flex-col justify-end items-center pb-3">

                <h1>Cheese Burger</h1>
                <h1>$4.99</h1>
            </div>

            {/*Phone card */}
            <div className="
            bg-indigo-400"></div>

            {/* Notifications card*/}
            <div className="
            bg-indigo-400"></div>

            {/* Menu card */}
            <div className="
            bg-[#ff9900] row-span-2 rounded-3xl flex pl-4 pt-3">Special Menus</div>

            {/* Person card */}
            <div className="
            bg-indigo-400 row-span-2 rounded-2xl col-start-1 flex flex-col justify-center gap-3.5">

                <div className="flex justify-start">🍔 Choose Dish</div>
                <div className="flex justify-end">🛒 Add to Cart</div>
                <div>🛵 Pay & Track</div>

            </div>

            {/* Analytics card */}
            <div className="
            bg-[#ff9900] row-start-2 col-start-2 col-span-2 row-span-2 pt-3 pl-5">

                <h1>Sales Analytics</h1>
                <h2>44,500</h2>
                <h3>For all time</h3>

            </div>

            {/* Chats card */}
            <div className="bg-indigo-400 pb-3"></div>

            {/* Ratings card */}
            <div className="bg-[#ff9900] flex flex-col justify-end items-center pb-3">Ratings</div>

            {/* Maps card */}
            <div className="
            bg-amber-300 rounded-2xl col-span-2 flex flex-col justify-end items-center pb-3">Maps</div>

        </div>

        </div>

        </>
    )
}