


export const songs = {
  101: { id: 101, title: "Blinding Lights", artist: "The Weeknd", album: "After Hours", duration: "3:20" },
  102: { id: 102, title: "Starboy", artist: "The Weeknd", album: "Starboy", duration: "3:50" },
  103: { id: 103, title: "Levitating", artist: "Dua Lipa", album: "Future Nostalgia", duration: "3:23" },
  104: { id: 104, title: "As It Was", artist: "Harry Styles", album: "Harry's House", duration: "2:47" },
  105: { id: 105, title: "Stay", artist: "The Kid LAROI", album: "F*CK LOVE 3", duration: "2:21" },
  106: { id: 106, title: "Heat Waves", artist: "Glass Animals", album: "Dreamland", duration: "3:58" },
  107: { id: 107, title: "Perfect", artist: "Ed Sheeran", album: "Divide", duration: "4:23" },
  108: { id: 108, title: "Peaches", artist: "Justin Bieber", album: "Justice", duration: "3:18" },
  109: { id: 109, title: "Believer", artist: "Imagine Dragons", album: "Evolve", duration: "3:24" },
  110: { id: 110, title: "Thunder", artist: "Imagine Dragons", album: "Evolve", duration: "3:07" },
  111: { id: 111, title: "Closer", artist: "The Chainsmokers", album: "Collage", duration: "4:04" },
  112: { id: 112, title: "Someone You Loved", artist: "Lewis Capaldi", album: "Divinely Uninspired", duration: "3:02" },
  113: { id: 113, title: "Bad Guy", artist: "Billie Eilish", album: "When We All Fall Asleep", duration: "3:14" },
  114: { id: 114, title: "Lovely", artist: "Billie Eilish", album: "Single", duration: "3:20" },
  115: { id: 115, title: "Night Changes", artist: "One Direction", album: "FOUR", duration: "3:46" },
  116: { id: 116, title: "505", artist: "Arctic Monkeys", album: "Favourite Worst Nightmare", duration: "4:13" },
  117: { id: 117, title: "Sweater Weather", artist: "The Neighbourhood", album: "I Love You.", duration: "4:00" },
  118: { id: 118, title: "After Dark", artist: "Mr.Kitty", album: "Time", duration: "4:17" },
  119: { id: 119, title: "Sunflower", artist: "Post Malone", album: "Hollywood's Bleeding", duration: "2:38" },
  120: { id: 120, title: "Until I Found You", artist: "Stephen Sanchez", album: "Easy On My Eyes", duration: "2:57" },
  121: { id: 121, title: "Dracula - JENNIE Remix", artist: "Tame Impala, JENNIE", album: "Easy On My Eyes", duration: "2:57", cardColor: "#6D8EA0" }
};


export const playlists = {
  1: { id: 1, name: "Liked Songs", songIds: [101,102,103,104,105,106] },
  2: { id: 2, name: "Workout Mix", songIds: [109,110,103,105] },
  3: { id: 3, name: "Late Night Drive Songs Collection Playlist", songIds: [115,116,117,118] },
  4: { id: 4, name: "Chill Vibes", songIds: [106,107,111,112] },
  5: { id: 5, name: "Sad Hours", songIds: [112,114,118,120] },
  6: { id: 6, name: "Pop Essentials", songIds: [101,103,104,108,111] },

};

export const recentPlaylist = {
  playlistId: 3,
  playedAt: "2025-09-18T11:00:00"
};

export const currentPlayback = {
  songId: 121,
  playlistId: 3,
  source: "playlist"
};

export const PlaylistCovers = import.meta.glob("../Assets/cover_imgs/*", {eager: true})

export const artistGroups = [

"Arijit Singh, Pritam, Sachin-Jigar and more",
"Shreya Ghoshal, Vishal-Shekhar, Armaan Malik and more",
"Anirudh Ravichander, Sid Sriram, Santhosh Narayanan and more",
"Yuvan Shankar Raja, Dhee, GV Prakash and more",
"Taylor Swift, Olivia Rodrigo, Sabrina Carpenter and more",
"The Weeknd, Post Malone, Drake and more",
"Dua Lipa, Ava Max, Zara Larsson and more",
"Ed Sheeran, Lewis Capaldi, James Arthur and more",

"Imagine Dragons, OneRepublic, Coldplay and more",
"Arctic Monkeys, The Neighbourhood, Tame Impala and more",
"Linkin Park, Green Day, Fall Out Boy and more",
"Twenty One Pilots, Panic! At The Disco, AJR and more",
"Aatif Aslam, KK, Shankar-Ehsaan-Loy, Pritam",
"Himesh Reshammiya, A.R.Rahman, Javed Ali",
"Sukhwinder Singh, Shaan, Ankit Tiwari",
"Yo Yo Honey Singh, Wajid, Neeraj Shridhar",
"Amaal Malik, Mikha Singh, Benny Dayal",

// "Bad Bunny, Karol G, Rauw Alejandro and more",
// "J Balvin, ROSALÍA, Ozuna and more",
"BTS, Jung Kook, BLACKPINK and more",
"Stray Kids, NewJeans, SEVENTEEN and more",

"Atif Aslam, Rahat Fateh Ali Khan, Ali Zafar and more",
"Abida Parveen, Asim Azhar, Young Stunners and more",
"Alan Walker, Martin Garrix, Marshmello and more",
"Kygo, Avicii, Zedd and more",
"Lady Gaga, Bruno Mars, ROSE",
"Adele, Billie Eilish, Sabrina Carpenter",

"Billie Eilish, Lana Del Rey, Lorde and more",
"Halsey, Melanie Martinez, Conan Gray and more",
"Khalid, Frank Ocean, Daniel Caesar and more",
"SZA, Summer Walker, Jhené Aiko and more",

// "Ilaiyaraaja, SP Balasubrahmanyam, KJ Yesudas and more",
// "Harris Jayaraj, Haricharan, Chinmayi and more",
// "A R Rahman, Hariharan, Shankar Mahadevan and more",
// "Vidyasagar, Unni Menon, Sujatha and more",

// "Sid Sriram, Pradeep Kumar, Sean Roldan and more",
// "Vijay Prakash, Shweta Mohan, Bombay Jayashri and more",
// "Yo Yo Honey Singh, Badshah, Raftaar and more",
// "Divine, KR$NA, Seedhe Maut and more",

// "AP Dhillon, Shinda Kahlon, Gurinder Gill and more",
// "Diljit Dosanjh, Karan Aujla, Shubh and more",
// "Sonu Nigam, KK, Shaan and more",
// "Neha Kakkar, Sunidhi Chauhan, Asees Kaur and more",

"Bruno Mars, Anderson .Paak, Silk Sonic and more",
"Justin Bieber, Shawn Mendes, Charlie Puth and more",
"Daft Punk, Justice, Porter Robinson and more",
"Glass Animals, Cage The Elephant, Foster The People and more"

];

export const generateRandomNum = (size) => {

  let number = Math.floor(Math.random() * size)

  // console.log(number)

  return number
}

export const contentRails =  [

  {
    "top" : "Made For",
    "bottom" : "You"
  },

  {
    "top" : "Nonstop music based on your favourite songs and artists.",
    "bottom" : "Recommend Stations"
  },


  {
    "bottom" : "Recents"
  },


  {
    "bottom" : "Popular Radio"
  },


  {
    "bottom" : "Your top mixes"
  },

]


export const shuffleArray = (array) => {


    array.sort(() => Math.random() - 0.5)

    return array;

}
