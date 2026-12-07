const fs = require("node:fs");

const playlist = [
  {
    artist: "Michael Jackson",
    music: [
      "Smooth Criminal.mp3",
      "Billie Jean.mp3",
      "Rock With You.mp3",
      "Beat It.mp3",
      "Thriller.mp3",
    ],
  },
  {
    artist: "Kenshi Yonezu",
    music: [
      "Lemon.mp3",
      "Peace Sign.mp3",
      "Jane Doe.mp3",
      "Kick Back.mp3",
      "Iris Out.mp3",
    ],
  },
  {
    artist: "LiSA",
    music: [
      "Adamas.mp3",
      "Crossing Field.mp3",
      "Gurenge.mp3",
      "Rising Hope.mp3",
      "Oath Sign.mp3",
    ],
  },
];

playlist.forEach((item) => {
  item.music.forEach((music) => {
    fs.writeFile(`${item.artist} - ${music}`, "", (error) => {
      if (error === null) {
        console.log("New music successfully created.");
      } else {
        console.log("Error occured.");
        console.error(error);
      }
    });
  });
});
