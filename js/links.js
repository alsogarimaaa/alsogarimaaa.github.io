// Photos: order here = order on the page. Add #wide for landscape or square photos (two columns wide).
//
// Videos: put any .mp4 in the page's folder and deploy. It shows up on that page, whatever its name:
//   videos/western  videos/traditional  videos/ugc  videos/promo  videos/travel  videos/acting  videos/makeup
// The "videos/..." lines below are optional: they only decide where among the photos a video goes.
// A file with that name takes that spot, and other videos fill the free spots in order.
// The Instagram reel meant for each spot is noted next to it. Spots with no video are hidden.
// A direct link such as "https://example.com/clip.mp4" also works.
const sections={
 "western": [
  "Modern & Western",
  [
   "img/western/1.jpg",
   "img/western/2.jpg",
   "img/western/3.jpg",
   "img/western/4.jpg",
   "img/western/5.jpg#wide",
   "img/western/6.jpg",
   "img/western/7.jpg",
   "img/western/8.jpg#wide",
   "img/western/9.jpg#wide",
   "img/western/10.jpg",
   "img/western/11.jpg",
   "img/western/12.jpg",
   "img/western/13.jpg",
   "img/western/14.jpg"
  ]
 ],
 "traditional": [
  "Traditional Clothing",
  [
   "img/traditional/1.jpg",
   "img/traditional/2.jpg",
   "img/traditional/3.jpg",
   "videos/traditional/1.mp4", // https://www.instagram.com/reel/Db8LoNXNf5U/
   "img/traditional/4.jpg",
   "img/traditional/5.jpg#wide",
   "img/traditional/6.jpg#wide",
   "videos/traditional/2.mp4", // https://www.instagram.com/reel/Dbx2SRPhZ4e/
   "img/traditional/7.jpg#wide",
   "img/traditional/8.jpg",
   "img/traditional/9.jpg",
   "videos/traditional/3.mp4", // https://www.instagram.com/reel/Db5nJ7tJcHk/
   "img/traditional/10.jpg",
   "img/traditional/11.jpg",
   "img/traditional/12.jpg#wide",
   "videos/traditional/4.mp4", // https://www.instagram.com/reel/DcK-ueGO2eH/
   "img/traditional/13.jpg#wide",
   "img/traditional/14.jpg#wide",
   "img/traditional/15.jpg#wide",
   "videos/traditional/5.mp4", // https://www.instagram.com/reel/DcQ3cSDOnZY/
   "img/traditional/16.jpg",
   "img/traditional/17.jpg",
   "img/traditional/18.jpg",
   "videos/traditional/6.mp4", // https://www.instagram.com/reel/DcbeGJyh4I3/
   "img/traditional/19.jpg",
   "img/traditional/20.jpg",
   "img/traditional/21.jpg",
   "videos/traditional/7.mp4", // https://www.instagram.com/reel/DcgNvANwNM6/
   "img/traditional/22.jpg",
   "img/traditional/23.jpg",
   "img/traditional/24.jpg",
   "videos/traditional/8.mp4", // https://www.instagram.com/reel/Dc_HY0TuWVx/
   "img/traditional/25.jpg",
   "img/traditional/26.jpg",
   "img/traditional/27.jpg",
   "img/traditional/28.jpg",
   "img/traditional/29.jpg",
   "img/traditional/30.jpg",
   "img/traditional/31.jpg",
   "img/traditional/32.jpg",
   "img/traditional/33.jpg",
   "img/traditional/34.jpg",
   "img/traditional/35.jpg"
  ]
 ],
 "ugc": [
  "Clothing Brands UGC",
  [
   "videos/ugc/1.mp4", // https://www.instagram.com/reel/DYL53yJhgrU/
   "videos/ugc/2.mp4", // https://www.instagram.com/reel/DYP0IaEB2cZ/
   "videos/ugc/3.mp4", // https://www.instagram.com/reel/DYT3ViqPJ4H/
   "videos/ugc/4.mp4", // https://www.instagram.com/reel/DYZysyiv8yN/
   "videos/ugc/5.mp4", // https://www.instagram.com/reel/DZM4ymqpDgj/
   "videos/ugc/6.mp4", // https://www.instagram.com/reel/DZPpz92TH6-/
   "videos/ugc/7.mp4" // https://www.instagram.com/reel/Db8L-_3RgzH/
  ]
 ],
 "promo": [
  "Advertisements",
  [
   ""
  ]
 ],
 "travel": [
  "Travel Experience (as a Host)",
  [
   "videos/travel/1.mp4", // https://www.instagram.com/reel/DY7aKtIFleK/
   "videos/travel/2.mp4", // https://www.instagram.com/reel/DZErSYXMWmP/
   "videos/travel/3.mp4" // https://www.instagram.com/reel/DZUkTcolPuq/
  ]
 ],
 "acting": [
  "Bollywood Acting",
  [
   ""
  ]
 ],
 "makeup": [
  "Makeup Shoots",
  [
   "videos/makeup/1.mp4", // https://www.instagram.com/reel/Dc0JRB6sM3K/
   "videos/makeup/2.mp4" // https://www.instagram.com/reel/DdTE463TrMx/
  ]
 ]
};
