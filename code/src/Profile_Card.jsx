import profile from "../assets/candid-photo.jpg"
import twitter from "../assets/twitter.png"
import linkedin from "../assets/linkedin.png"

export function ProfileCard() {
  return (
    <>
      {/* Screen Wrapper */}
      <div className="flex justify-center items-center min-h-screen bg-[#d9d9cc]">

        {/* Main Card Wrapper */}
        <div className="w-[320px]">

          {/* Top Pink Section */}
          <div className="bg-pink-500 flex justify-center items-center h-[160px] rounded-t-[60px]">

            {/* Profile Wrapper */}
            <div className="relative">

              {/* Profile Image */}
              <img
                src={profile}
                alt="Profile"
                className="w-25 h-25 rounded-full border-4 border-gray-700"
              />

              {/* Green Status Dot */}
              <div className="w-7 h-7 bg-green-600 absolute rounded-full bottom-3 right-3 border-2 border-amber-50"></div>

            </div>

          </div>

          {/* Player White Information Section */}
          <div className="flex flex-col justify-center items-center px-6 py-5 bg-white rounded-b-[60px]">

            {/* Name */}
            <h1 className="text-3xl font-bold">
              Matt Adetola
            </h1>

            {/* Role */}
            <h3 className="text-xl mt-1">
              Product Design
            </h3>

            {/* Divider Line */}
            <div className="w-full bg-black h-[3px] mt-4"></div>

            {/* Bio */}
            <p className="my-4 text-left italic leading-relaxed w-full">
              I joined this platform to increase <br />
              my knowledge about UI/UX designs, <br />
              i will also love to learn more from <br />
              friends and organizers on this <br />
              space
            </p>

            {/* Divider Line */}
            <div className="w-full h-[3px] bg-black"></div>

            {/* Twitter Row */}
            <div className="flex items-center gap-4 my-4 w-full">
              <img
                src={twitter}
                alt="Twitter"
                className="h-8 w-8"
              />
              <h2 className="font-bold font-mono">
                Lency1013
              </h2>
            </div>

            {/* LinkedIn Row */}
            <div className="flex items-center gap-4 w-full">
              <img
                src={linkedin}
                alt="LinkedIn"
                className="h-8 w-8"
              />
              <h2 className="font-bold font-mono">
                kayode Emmanuel
              </h2>
            </div>

          </div>

        </div>

      </div>
    </>
  )
}