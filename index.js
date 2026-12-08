const fs = require("node:fs/promises");
const path = require("node:path");

const playlist = [
  {
    artist: "Michael Jackson",
    music: [
      "Smooth Criminal",
      "Billie Jean",
      "Rock With You",
      "Beat It",
      "Thriller",
    ],
  },
  {
    artist: "Kenshi Yonezu",
    music: [
      "Lemon", "Peace Sign", "Jane Doe", "Kick Back", "Iris Out"
    ],
  },
  {
    artist: "LiSA",
    music: [
      "Adamas", "Crossing Field", "Gurenge", "Rising Hope", "Oath Sign"
    ],
  },
];

playlist.forEach((item) => {
  item.music.forEach(async (music) => {
    const dirPath = path.join("Playlist", `${item.artist}`);
    await fs.mkdir(dirPath, { recursive: true });
    const musicPath = path.join(dirPath, `${item.artist} - ${music}.mp3`);
    fs.writeFile(musicPath, "", (error) => {
      if (error === null) {
        console.log("New music successfully created.");
      } else {
        console.log("Error occured.");
        console.error(error);
      }
    });
  });
});
