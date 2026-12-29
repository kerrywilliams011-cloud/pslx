// PSLX Shows: the monthly PSLX shows, shown at the very top of the homepage (Kerry, 2026-12-10).
// Kept by Nece (Agent 014). One line per show, oldest first.
//   month     : "YYYY-MM"
//   label     : what the card says until Kerry gives the show's real name
//   title     : the show's name, from Kerry ("" = not given yet; the card shows the label)
//   youtubeId : the 11-character id from the YouTube link (youtube.com/watch?v=THIS_PART). "" = "Coming soon to YouTube"
//   desc      : one or two lines about the show, from Kerry ("" = none yet)
//   reels     : short tall clips from that show (Kerry, 2026-12-22): title, youtubeId, img (cover in reels/). reelsNote = the line above them.
// channel: the PSLX YouTube channel link once Kerry has built it ("" = "Channel coming soon").
// live: the PSLX Live player at the very top of the homepage (Kerry, 2026-12-10).
//   channelId : the channel's ID, starts with UC (from youtube.com/channel/UC...). "" until the channel exists.
//   on        : true while PSLX is streaming live, false when not. The site can't tell by itself (no API key),
//               so whoever starts the stream flips this to true, and back to false after. One-line change.
//   title     : what the live player says ("" = "PSLX Live").
//   note      : the next live show, from Kerry only, e.g. "Friday, Jan. 9 · 7 p.m." ("" = no line).
// No invented titles, guests or descriptions: only what Kerry gives us.
window.PSLX_SHOWS = {
  "channel": "https://www.youtube.com/@pslx-org",
  "live": { "channelId": "", "on": false, "title": "", "note": "" },
  "shows": [
    { "month": "2026-01", "label": "Episode · January 2026",   "title": "", "youtubeId": "", "desc": "",
      "reelsNote": "Clips from the first PSLX show, Saturday, January 24, 2026, at BEATDROP in Lacey, WA.",
      "reels": [
        { "title": "The Night", "youtubeId": "4wPc-PhN290", "img": "reels/2026-01-the-night.jpg" },
        { "title": "ISZA V", "youtubeId": "st0gNdwGEco", "img": "reels/2026-01-isza-v.jpg" },
        { "title": "Caleb Jermaine", "youtubeId": "Y4CBC2LNb5A", "img": "reels/2026-01-caleb-jermaine.jpg" },
        { "title": "Britaney Baldwin", "youtubeId": "rheDYrQDwkM", "img": "reels/2026-01-britaney-baldwin.jpg" },
        { "title": "D Crews", "youtubeId": "-qnXQTL8FKY", "img": "reels/2026-01-d-crews.jpg" },
        { "title": "Lega'C Jones", "youtubeId": "N_T0OGA-svU", "img": "reels/2026-01-legac-jones.jpg" }
      ] },
    { "month": "2026-02", "label": "Episode · February 2026",  "title": "", "youtubeId": "", "desc": "" },
    { "month": "2026-03", "label": "Episode · March 2026",     "title": "", "youtubeId": "", "desc": "" },
    { "month": "2026-04", "label": "Episode · April 2026",     "title": "", "youtubeId": "", "desc": "" },
    { "month": "2026-05", "label": "Episode · May 2026",       "title": "", "youtubeId": "", "desc": "" },
    { "month": "2026-06", "label": "Episode · June 2026",      "title": "", "youtubeId": "", "desc": "" },
    { "month": "2026-07", "label": "Episode · July 2026",      "title": "", "youtubeId": "", "desc": "" },
    { "month": "2026-08", "label": "Episode · August 2026",    "title": "", "youtubeId": "", "desc": "" },
    { "month": "2026-09", "label": "Episode · September 2026", "title": "", "youtubeId": "", "desc": "" },
    { "month": "2026-10", "label": "Episode · October 2026",   "title": "", "youtubeId": "", "desc": "" },
    { "month": "2026-11", "label": "Episode · November 2026",  "title": "", "youtubeId": "", "desc": "" },
    { "month": "2026-12", "label": "Episode · December 2026",  "title": "The Next Gen", "youtubeId": "7FZzAFG7bAI",
      "desc": "The Next Gen at Edison Live First Friday, Friday, Dec. 4, 2026. A Krownless Kings program on PSLX.",
      "setsNote": "Every artist's full set from The Next Gen, Dec. 4, 2026.",
      "sets": [
        { "title": "B.A. Chimp & BH", "youtubeId": "NWIGl0xUv5M" },
        { "title": "Dolo", "youtubeId": "j8nP1NxZP4E" },
        { "title": "Chi and P", "youtubeId": "DRsRCAStbN8" },
        { "title": "Hollow Squeeze", "youtubeId": "bFYF3zdmOvc" },
        { "title": "T.G. Dubb & Leek", "youtubeId": "BQqHzcMrjGY" },
        { "title": "Yucka Man", "youtubeId": "yBO7x1yM91k" }
      ],
      "reelsNote": "Clips from The Next Gen, Dec. 4, 2026.",
      "reels": [
        { "title": "The Whole Night", "youtubeId": "tIKj7nCOQAU", "img": "reels/2026-12-next-gen-the-whole-night.jpg" },
        { "title": "The First Three Acts", "youtubeId": "9tQPctG4y6s", "img": "reels/2026-12-next-gen-first-three.jpg" },
        { "title": "The Last Three Acts", "youtubeId": "TID5_SEU0MY", "img": "reels/2026-12-next-gen-last-three.jpg" }
      ] }
  ]
};
