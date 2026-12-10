// PSLX: every story on the site lives in this one file. Nece (Agent 014) rewrites it for each edition.
// Same rules as The Cookout Report, its own stories:
// size: "card" (headline + summary) or "brief" (one-liner).
// label: "Confirmed" (the venue, artist, festival or agency said it) or "Reported" (a named outlet says so).
// region: the city shown on the story ("Seattle, WA"). state: WA, OR, ID, MT, UT or NorCal (for the region buttons).
// section: Live Tonight · The Artists · Festivals & Events · Venues & Stages · Creator Opportunities · Around the Region.
// "slides" = the top-stories slideshow, in order. "top5" = The setlist. "ticker" = the blue line at the top.
// Photos: 330px Wikimedia Commons files, free to publish, credit and license on the source line.
//         No free photo of the place itself = a related place (the alt text says what it shows).
// No invented facts. No minors' names or faces. Never name alleged victims. Crime stories say "charged, not convicted".
window.PSLX = {
  "status": "PSLX · Puget Sound Live Experience",
  "edition": "Thursday, December 10, 2026",
  "updated": "Dec 10, 2026",
  "publisher": "Operated by Kerry Williams Worldwide LLC · Programming from UFamily.org & Krownless Kings · Tacoma, WA",
  "slides": ["stumptown-music-hall-lineup", "tacoma-taip-2027-2028", "yule-melt-apex-everett", "mt-fog-troy-cover", "doug-fir-reopens-feb-2027"],
  "top5": ["stumptown-music-hall-lineup", "tacoma-taip-2027-2028", "yule-melt-apex-everett", "kexp-best-of-2026-countdown", "red-museum-sacramento-at-risk"],
  "ticker": ["yule-melt-apex-everett", "tacoma-taip-2027-2028", "kexp-best-of-2026-countdown", "doug-fir-reopens-feb-2027", "stumptown-music-hall-lineup"],
  "stories": [
    {
      "id": "kexp-best-of-2026-countdown",
      "section": "Live Tonight", "size": "card",
      "region": "Seattle, WA", "state": "WA",
      "headline": "KEXP to count down listeners' 100 top albums of 2026 on Friday, Dec. 18",
      "short": "KEXP Best of 2026 airs Dec. 18",
      "dek": "Listener voting for KEXP's Best of 2026 has closed. The Seattle station will count down the 100 top albums of the year on Friday, Dec. 18.",
      "label": "Confirmed",
      "source": "KEXP", "url": "https://www.kexp.org/countdowns/best-of-2026/closed", "date": "read Dec 10, 2026",
      "img": "https://upload.wikimedia.org/wikipedia/commons/thumb/0/08/KEXP_Seattle_Center_Studio_LED_Scroll_Screen.jpg/330px-KEXP_Seattle_Center_Studio_LED_Scroll_Screen.jpg",
      "alt": "LED scroll sign on KEXP's Seattle Center studio building showing the song now playing",
      "credit": "Maiacosis / Wikimedia Commons · CC BY-SA 4.0",
      "creditUrl": "https://commons.wikimedia.org/wiki/File:KEXP_Seattle_Center_Studio_LED_Scroll_Screen.jpg"
    },
    {
      "id": "mt-fog-troy-cover",
      "section": "The Artists", "size": "card",
      "region": "Seattle, WA", "state": "WA",
      "headline": "Seattle trio Mt Fog releases Sinéad O'Connor 'Troy' cover on her 60th birthday",
      "short": "Mt Fog covers Sinéad O'Connor",
      "dek": "Mt Fog, a Seattle trio fronted by Carolyn B., put out its version of O'Connor's \"Troy\" on Dec. 8, which would have been the late singer's 60th birthday. The Stranger's Pop Loser column calls the band's take an upbeat requiem rather than a copy of the original.",
      "label": "Reported",
      "source": "The Stranger", "url": "https://www.thestranger.com/pop-loser/pop-loser-mt-fog-covers-sinead-oconnor-on-her-60th-birthday/", "date": "Dec 9, 2026",
      "img": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/aa/Seattle_skyline_from_Kerry_Park%2C_March_2019.jpg/330px-Seattle_skyline_from_Kerry_Park%2C_March_2019.jpg",
      "alt": "Seattle skyline seen from Kerry Park",
      "credit": "SounderBruce / Wikimedia Commons · CC BY-SA 4.0",
      "creditUrl": "https://commons.wikimedia.org/wiki/File:Seattle_skyline_from_Kerry_Park,_March_2019.jpg"
    },
    {
      "id": "yule-melt-apex-everett",
      "section": "Festivals & Events", "size": "card",
      "region": "Everett, WA", "state": "WA",
      "headline": "Summer Meltdown community reunites for 'Yule Melt' indoor festival at APEX Everett",
      "short": "Yule Melt hits APEX Everett Dec. 12",
      "dek": "Summer Meltdown is staging Yule Melt, a holiday reunion with several stages and rooms of live music and art, in Kings Hall at the APEX Art & Culture Center, 1611 Everett Ave. It runs Saturday, Dec. 12 from 6 p.m. to 1:30 a.m., with details at SummerMeltdown.com.",
      "label": "Reported",
      "source": "The Everett Herald", "url": "https://www.heraldnet.com/2026/12/09/yule-melt-a-storybook-nutcracker-a-video-game-concert-and-more/", "date": "Dec 9, 2026",
      "img": "https://upload.wikimedia.org/wikipedia/commons/thumb/4/49/Everett%2C_WA_-_1611_Everett_Ave_01.jpg/330px-Everett%2C_WA_-_1611_Everett_Ave_01.jpg",
      "alt": "The historic building at 1611 Everett Avenue in Everett, Washington, photographed in 2008",
      "credit": "Joe Mabel / Wikimedia Commons · CC BY-SA 3.0",
      "creditUrl": "https://commons.wikimedia.org/wiki/File:Everett,_WA_-_1611_Everett_Ave_01.jpg"
    },
    {
      "id": "stumptown-music-hall-lineup",
      "section": "Venues & Stages", "size": "card",
      "region": "Portland, OR", "state": "OR",
      "headline": "Portland's new Stumptown Music Hall names first acts, with Jack White opening in April",
      "short": "Stumptown Music Hall books Jack White",
      "dek": "A 68,000-square-foot hall built by AEG and local promoter Monqui Presents is set to open next April on the east end of the former Lloyd Center mall, holding 2,000 to 4,000 people. Jack White plays April 27 and 28, and Leon Bridges, The Decemberists, Portugal. The Man, The Shins, Tinashe and King Gizzard and the Lizard Wizard are also on the early lineup, with general ticket sales starting Friday, Dec. 11 at 10 a.m.",
      "label": "Reported",
      "source": "OPB", "url": "https://www.opb.org/article/2026/12/08/portland-stumptown-music-hall-announces-first-shows-lineup/", "date": "Dec 8, 2026",
      "img": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/76/Lloyd_Center_exterior%2C_Portland%2C_Oregon%2C_September_2025.jpg/330px-Lloyd_Center_exterior%2C_Portland%2C_Oregon%2C_September_2025.jpg",
      "alt": "Exterior of Lloyd Center in Portland, Oregon, September 2025",
      "credit": "Another Believer / Wikimedia Commons · CC BY-SA 4.0",
      "creditUrl": "https://commons.wikimedia.org/wiki/File:Lloyd_Center_exterior,_Portland,_Oregon,_September_2025.jpg"
    },
    {
      "id": "doug-fir-reopens-feb-2027",
      "section": "Venues & Stages", "size": "card",
      "region": "Portland, OR", "state": "OR",
      "headline": "Doug Fir Lounge to reopen Feb. 13 at new Southeast Morrison Street home",
      "short": "Doug Fir Lounge returns Feb. 13",
      "dek": "Monqui Presents is moving the Portland club into 301 SE Morrison St., a room for about 300 people, more than three years after its last show in the Jupiter Hotel basement on Sept. 30, 2023. Ciarán opens the new room on Feb. 13, followed by Horse Feathers, Deerhoof, a Sylvan Esso DJ set and Cloud Nothings.",
      "label": "Reported",
      "source": "Willamette Week", "url": "https://www.wweek.com/music/2026/12/01/doug-fir-lounge-will-finally-reopen-in-february-at-new-location/", "date": "Dec 1, 2026",
      "img": "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1e/Doug_Fir_Lounge.jpg/330px-Doug_Fir_Lounge.jpg",
      "alt": "The Doug Fir Lounge at its former location in Portland, Oregon, photographed in 2010",
      "credit": "Jeremy Reding / Wikimedia Commons · CC BY-SA 2.0",
      "creditUrl": "https://commons.wikimedia.org/wiki/File:Doug_Fir_Lounge.jpg"
    },
    {
      "id": "tacoma-taip-2027-2028",
      "section": "Creator Opportunities", "size": "card",
      "region": "Tacoma, WA", "state": "WA",
      "headline": "Tacoma offers $4,000 artist grants; applications due Jan. 25, 2027",
      "short": "Tacoma artist grants: due Jan. 25",
      "dek": "The city's Tacoma Artists Initiative Program for 2027–2028 pays $4,000 to each selected artist who lives in Tacoma, is at least 18 and makes artwork regularly, for projects in Tacoma between April 1, 2027 and Dec. 31, 2028. Applications go through tacomaarts.submittable.com and close Monday, Jan. 25, 2027 at 11:59 p.m.; artists funded in 2025–2026 cannot apply.",
      "label": "Confirmed",
      "source": "City of Tacoma, Arts & Cultural Vitality", "url": "https://tacoma.gov/artsopps", "date": "page current as of Dec 10, 2026",
      "img": "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6a/Downtown_Tacoma_skyline_from_Pacific_Avenue_%26_32nd_Street_%282024%29.jpg/330px-Downtown_Tacoma_skyline_from_Pacific_Avenue_%26_32nd_Street_%282024%29.jpg",
      "alt": "Downtown Tacoma skyline seen down Pacific Avenue",
      "credit": "SounderBruce / Wikimedia Commons · CC BY-SA 4.0",
      "creditUrl": "https://commons.wikimedia.org/wiki/File:Downtown_Tacoma_skyline_from_Pacific_Avenue_%26_32nd_Street_(2024).jpg"
    },
    {
      "id": "red-museum-sacramento-at-risk",
      "section": "Around the Region", "size": "card",
      "region": "Sacramento, CA", "state": "NorCal",
      "headline": "Sacramento DIY venue Red Museum needs $100,000 by end of January or will close",
      "short": "Red Museum fights to stay open",
      "dek": "The volunteer-run music and art space at 212 15th St. in Alkali Flat has been shut for about six months over permit and code issues, after a $3,000 fine in July for having no entertainment permit. Its team is raising $100,000 for two ADA-compliant bathrooms, a wider fire exit and permits, and says the venue will close for good if the money isn't in by the end of January.",
      "label": "Reported",
      "source": "ABridged", "url": "https://www.abridged.org/news/the-red-museum-at-risk-of-closing/", "date": "Dec 4, 2026",
      "img": "https://upload.wikimedia.org/wikipedia/commons/thumb/1/11/Alkali_Flat_West_Historic_District.JPG/330px-Alkali_Flat_West_Historic_District.JPG",
      "alt": "Houses in the Alkali Flat West Historic District, Sacramento",
      "credit": "Shortride / Wikimedia Commons · CC BY-SA 3.0",
      "creditUrl": "https://commons.wikimedia.org/wiki/File:Alkali_Flat_West_Historic_District.JPG"
    },
    {
      "id": "valley-music-hall-demolition",
      "section": "Around the Region", "size": "card",
      "region": "North Salt Lake, UT", "state": "UT",
      "headline": "Utah's former Valley Music Hall, a 1965 theater-in-the-round, is being torn down",
      "short": "Utah's Valley Music Hall comes down",
      "dek": "Demolition of the Bountiful Regional Center, once the roughly 3,000-seat Valley Music Hall off I-15 in North Salt Lake, began Oct. 5, a spokesperson for the Church of Jesus Christ of Latter-day Saints, which owns the building, told the Tribune. It opened with \"Carousel\" on July 19, 1965, later hosted acts including The Monkees, Johnny Cash and Willie Nelson, and the church has not said what will go on the land.",
      "label": "Reported",
      "source": "The Salt Lake Tribune", "url": "https://www.sltrib.com/news/2026/12/09/bountifuls-white-dome-concert-hall/", "date": "Dec 9, 2026",
      "img": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a0/2015-09-29_11_06_40_View_south_along_Interstate_15_near_milepost_314_approaching_Exit_313_%28Interstate_215_south%29_in_North_Salt_Lake%2C_Utah.jpg/330px-2015-09-29_11_06_40_View_south_along_Interstate_15_near_milepost_314_approaching_Exit_313_%28Interstate_215_south%29_in_North_Salt_Lake%2C_Utah.jpg",
      "alt": "Interstate 15 running south through North Salt Lake, Utah",
      "credit": "Famartin / Wikimedia Commons · CC BY-SA 4.0",
      "creditUrl": "https://commons.wikimedia.org/wiki/File:2015-09-29_11_06_40_View_south_along_Interstate_15_near_milepost_314_approaching_Exit_313_(Interstate_215_south)_in_North_Salt_Lake,_Utah.jpg"
    }
  ]
};
