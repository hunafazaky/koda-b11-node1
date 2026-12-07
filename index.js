const fs = require("node:fs");

const music = [
  "Michael Jackson - Smooth Criminal.mp3",
  "Michael Jackson - Billie Jean.mp3",
  "Michael Jackson - Rock With You.mp3",
  "Michael Jackson - Beat It.mp3",
  "Michael Jackson - Thriller.mp3",
  "Kenshi Yonezu - Lemon.mp3",
  "Kenshi Yonezu - Peace Sign.mp3",
  "Kenshi Yonezu - Jane Doe.mp3",
  "Kenshi Yonezu - Kick Back.mp3",
  "Kenshi Yonezu - Iris Out.mp3",
  "LiSA - Adamas.mp3",
  "LiSA - Crossing Field.mp3",
  "LiSA - Gurenge.mp3",
  "LiSA - Rising Hope.mp3",
  "LiSA - Oath Sign.mp3",
];

music.forEach((item) => {
  fs.writeFile(item, "", (error) => {
    console.log(error);
  });
});
