import { useState } from "react";
import { Link } from "react-router-dom";

const awardsData = [
  {
    title: "Ben-Hur",
    year: 1959,
    poster: "https://upload.wikimedia.org/wikipedia/commons/2/27/Ben_Hur_1959_film_Poster.jpg",
    oscars: 11,
    oscarNominations: 12,
    awards: [
      { name: "Academy Awards (Oscars)", detail: "11 wins — Best Picture, Director, Actor, Cinematography + 7 more", icon: "🏆" },
      { name: "Golden Globes", detail: "Best Director, Best Supporting Actor", icon: "🌟" },
      { name: "BAFTA", detail: "Best Film from any Source", icon: "🎭" },
    ],
    synopsis: "Judah Ben-Hur, a Jewish prince betrayed and sent into slavery by a Roman friend, seeks revenge and redemption.",
  },
  {
    title: "Titanic",
    year: 1997,
    poster: "https://m.media-amazon.com/images/I/81iulo9d2qL._AC_UF894,1000_QL80_.jpg",
    oscars: 11,
    oscarNominations: 14,
    awards: [
      { name: "Academy Awards (Oscars)", detail: "11 wins — Best Picture, Director, Cinematography, Score + 7 more", icon: "🏆" },
      { name: "Golden Globes", detail: "Best Drama Film, Best Director, Best Original Score", icon: "🌟" },
      { name: "BAFTA", detail: "Best Cinematography, Best Sound, Best Visual Effects", icon: "🎭" },
      { name: "MTV Movie Awards", detail: "Best Movie, Best Kiss", icon: "🎬" },
    ],
    synopsis: "A romance blossoms between a wealthy socialite and a penniless artist aboard the ill-fated RMS Titanic.",
  },
  {
    title: "The Lord of the Rings: The Return of the King",
    year: 2003,
    poster: "https://upload.wikimedia.org/wikipedia/en/4/48/Lord_Rings_Return_King.jpg",
    oscars: 11,
    oscarNominations: 11,
    awards: [
      { name: "Academy Awards (Oscars)", detail: "11 wins from 11 nominations — Best Picture, Director, Score, Song + 8 more", icon: "🏆" },
      { name: "Golden Globes", detail: "Best Drama Film, Best Director, Best Original Score", icon: "🌟" },
      { name: "BAFTA", detail: "Best Film, Best Director, Best Visual Effects", icon: "🎭" },
      { name: "Saturn Awards", detail: "Best Fantasy Film, Best Director, Best Actor", icon: "🪐" },
    ],
    synopsis: "The final battle for Middle-earth begins as Frodo and Sam continue their perilous journey to destroy the One Ring.",
  },
  {
    title: "West Side Story",
    year: 1961,
    poster: "https://upload.wikimedia.org/wikipedia/en/2/2e/West_Side_Story_2021_Official_Poster.jpg",
    oscars: 10,
    oscarNominations: 11,
    awards: [
      { name: "Academy Awards (Oscars)", detail: "10 wins — Best Picture, Director (two directors), Supporting Actor, Supporting Actress + 6 more", icon: "🏆" },
      { name: "Golden Globes", detail: "Best Musical, Best Supporting Actress", icon: "🌟" },
    ],
    synopsis: "A modern Romeo & Juliet tale set in 1950s New York between rival street gangs, the Jets and the Sharks.",
  },
  {
    title: "The Last Emperor",
    year: 1987,
    poster: "https://m.media-amazon.com/images/M/MV5BYjIxYWFiMDgtZTgyMy00MjFiLWIyMmEtNGIyZjc1NTRlMzQ3XkEyXkFqcGc@._V1_.jpg",
    oscars: 9,
    oscarNominations: 9,
    awards: [
      { name: "Academy Awards (Oscars)", detail: "9 wins from 9 nominations — Best Picture, Director, Screenplay, Cinematography + 5 more", icon: "🏆" },
      { name: "Golden Globes", detail: "Best Drama Film, Best Director, Best Original Score", icon: "🌟" },
      { name: "BAFTA", detail: "Best Film, Best Direction, Best Cinematography", icon: "🎭" },
    ],
    synopsis: "The epic life of Aisin-Gioro Pu Yi, the last Emperor of China, from his opulent early life to his later years.",
  },
  {
    title: "Gone with the Wind",
    year: 1939,
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQEGdrKNOg9EfH2PVd3zmm4wm_qWXHT-UBAcw&s",
    oscars: 8,
    oscarNominations: 13,
    awards: [
      { name: "Academy Awards (Oscars)", detail: "8 wins — Best Picture, Director, Actress, Supporting Actress, Screenplay + 3 more", icon: "🏆" },
      { name: "National Film Registry", detail: "Preserved as 'culturally, historically significant'", icon: "🏛️" },
    ],
    synopsis: "A manipulative Southern belle navigates romance and survival during the American Civil War and Reconstruction.",
  },
  {
    title: "Schindler's List",
    year: 1993,
    poster: "https://www.tallengestore.com/cdn/shop/files/SchindlersList_1993_-StevenSpielberg-HollywoodClassicWarMoviePoster_b642693c-19d3-44db-a29c-944928826c3c.jpg?v=1732608511",
    oscars: 7,
    oscarNominations: 12,
    awards: [
      { name: "Academy Awards (Oscars)", detail: "7 wins — Best Picture, Director, Screenplay, Cinematography + 3 more", icon: "🏆" },
      { name: "Golden Globes", detail: "Best Drama Film, Best Director", icon: "🌟" },
      { name: "BAFTA", detail: "Best Film, Best Director, Best Cinematography", icon: "🎭" },
      { name: "Directors Guild Award", detail: "Outstanding Directorial Achievement", icon: "🎬" },
    ],
    synopsis: "Oskar Schindler, a German businessman, saves over a thousand Polish Jews during the Holocaust by employing them in his factories.",
  },
  {
    title: "The Godfather",
    year: 1972,
    poster: "https://upload.wikimedia.org/wikipedia/en/thumb/1/1c/Godfather_ver1.jpg/220px-Godfather_ver1.jpg",
    oscars: 3,
    oscarNominations: 11,
    awards: [
      { name: "Academy Awards (Oscars)", detail: "3 wins — Best Picture, Actor (Brando), Adapted Screenplay", icon: "🏆" },
      { name: "Golden Globes", detail: "Best Drama Film, Best Director, Best Actor (Drama)", icon: "🌟" },
      { name: "National Film Registry", detail: "Selected for preservation as culturally significant", icon: "🏛️" },
      { name: "AFI 100 Years", detail: "Ranked #2 Greatest American Film of all time", icon: "🎖️" },
    ],
    synopsis: "The aging patriarch of an organised crime dynasty transfers control of his empire to his reluctant son.",
  },
  {
    title: "Parasite",
    year: 2019,
    poster: "https://upload.wikimedia.org/wikipedia/en/thumb/5/53/Parasite_%282019_film%29.png/220px-Parasite_%282019_film%29.png",
    oscars: 4,
    oscarNominations: 6,
    awards: [
      { name: "Academy Awards (Oscars)", detail: "4 wins — Best Picture, Director, International Film, Original Screenplay", icon: "🏆" },
      { name: "Palme d'Or (Cannes)", detail: "First Korean film to win the Palme d'Or", icon: "🌿" },
      { name: "Golden Globes", detail: "Best Foreign Language Film", icon: "🌟" },
      { name: "BAFTA", detail: "Best Film Not in the English Language, Best Original Screenplay", icon: "🎭" },
      { name: "Screen Actors Guild", detail: "Outstanding Cast in a Motion Picture", icon: "🎬" },
    ],
    synopsis: "A poor Korean family schemes to become employed by a wealthy family, with unexpected and dark consequences.",
  },
  {
    title: "Everything Everywhere All at Once",
    year: 2022,
    poster: "https://upload.wikimedia.org/wikipedia/en/1/1e/Everything_Everywhere_All_at_Once.jpg",
    oscars: 7,
    oscarNominations: 11,
    awards: [
      { name: "Academy Awards (Oscars)", detail: "7 wins — Best Picture, Director, Actress, Supporting Actor, Supporting Actress, Screenplay + 1 more", icon: "🏆" },
      { name: "Golden Globes", detail: "Best Screenplay, Best Supporting Actor", icon: "🌟" },
      { name: "BAFTA", detail: "Best Original Screenplay, Best Editing", icon: "🎭" },
      { name: "Screen Actors Guild", detail: "Outstanding Cast, Outstanding Actress, Outstanding Supporting Actor", icon: "🎬" },
      { name: "Critics Choice", detail: "Best Picture, Best Director", icon: "🏅" },
    ],
    synopsis: "A middle-aged Chinese-American laundromat owner must connect with parallel universe versions of herself to save the multiverse.",
  },
  {
    title: "Oppenheimer",
    year: 2023,
    poster: "https://upload.wikimedia.org/wikipedia/en/4/4a/Oppenheimer_%28film%29.jpg",
    oscars: 7,
    oscarNominations: 13,
    awards: [
      { name: "Academy Awards (Oscars)", detail: "7 wins — Best Picture, Director, Actor, Supporting Actor, Cinematography + 2 more", icon: "🏆" },
      { name: "Golden Globes", detail: "Best Drama Film, Best Director, Best Actor (Drama)", icon: "🌟" },
      { name: "BAFTA", detail: "Best Film, Best Director, Best Actor, Best Supporting Actor + 3 more", icon: "🎭" },
      { name: "Critics Choice", detail: "Best Picture, Best Director, Best Actor", icon: "🏅" },
    ],
    synopsis: "The story of J. Robert Oppenheimer and the Manhattan Project that created the world's first atomic bomb.",
  },
  {
  title: "Forrest Gump",
  year: 1994,
  poster: "https://upload.wikimedia.org/wikipedia/en/6/67/Forrest_Gump_poster.jpg",
  oscars: 6,
  oscarNominations: 13,
  awards: [
    { name: "Academy Awards (Oscars)", detail: "6 wins — Best Picture, Director, Actor, Adapted Screenplay + 2 more", icon: "🏆" },
    { name: "Golden Globes", detail: "Best Actor, Best Director, Best Picture", icon: "🌟" },
  ],
  synopsis: "The life journey of Forrest, a simple man witnessing and influencing major historical events.",
},
{
  title: "Gladiator",
  year: 2000,
  poster: "https://m.media-amazon.com/images/I/816ibBoB3ML.jpg",
  oscars: 5,
  oscarNominations: 12,
  awards: [
    { name: "Academy Awards (Oscars)", detail: "5 wins — Best Picture, Actor, Costume Design + 2 more", icon: "🏆" },
    { name: "Golden Globes", detail: "Best Motion Picture (Drama)", icon: "🌟" },
  ],
  synopsis: "A betrayed Roman general seeks revenge against the corrupt emperor who murdered his family.",
},
{
  title: "The Dark Knight",
  year: 2008,
  poster: "https://upload.wikimedia.org/wikipedia/en/8/8a/Dark_Knight.jpg",
  oscars: 2,
  oscarNominations: 8,
  awards: [
    { name: "Academy Awards (Oscars)", detail: "2 wins — Best Supporting Actor (Heath Ledger), Sound Editing", icon: "🏆" },
    { name: "BAFTA", detail: "Best Supporting Actor", icon: "🎭" },
  ],
  synopsis: "Batman faces the Joker, a criminal mastermind who plunges Gotham into chaos.",
},
{
  title: "Joker",
  year: 2019,
  poster: "https://upload.wikimedia.org/wikipedia/en/e/e1/Joker_%282019_film%29_poster.jpg",
  oscars: 2,
  oscarNominations: 11,
  awards: [
    { name: "Academy Awards (Oscars)", detail: "2 wins — Best Actor, Best Original Score", icon: "🏆" },
    { name: "Golden Globes", detail: "Best Actor, Best Score", icon: "🌟" },
  ],
  synopsis: "A mentally troubled comedian descends into madness and becomes the Joker.",
},
{
  title: "Avengers: Endgame",
  year: 2019,
  poster: "https://upload.wikimedia.org/wikipedia/en/0/0d/Avengers_Endgame_poster.jpg",
  oscars: 0,
  oscarNominations: 1,
  awards: [
    { name: "Academy Awards (Oscars)", detail: "Nominated for Best Visual Effects", icon: "🏆" },
    { name: "MTV Movie Awards", detail: "Best Movie", icon: "🎬" },
  ],
  synopsis: "The Avengers assemble once more to reverse Thanos' actions and restore balance.",
},
{
  title: "Interstellar",
  year: 2014,
  poster: "https://upload.wikimedia.org/wikipedia/en/b/bc/Interstellar_film_poster.jpg",
  oscars: 1,
  oscarNominations: 5,
  awards: [
    { name: "Academy Awards (Oscars)", detail: "Best Visual Effects", icon: "🏆" },
    { name: "BAFTA", detail: "Best Special Visual Effects", icon: "🎭" },
  ],
  synopsis: "A team travels through a wormhole in space in search of a new home for humanity.",
},
{
  title: "Inception",
  year: 2010,
  poster: "https://upload.wikimedia.org/wikipedia/en/7/7f/Inception_ver3.jpg",
  oscars: 4,
  oscarNominations: 8,
  awards: [
    { name: "Academy Awards (Oscars)", detail: "4 wins — Cinematography, Sound, Visual Effects + 1 more", icon: "🏆" },
  ],
  synopsis: "A thief steals information by entering people's dreams.",
},
{
  title: "The Matrix",
  year: 1999,
  poster: "https://upload.wikimedia.org/wikipedia/en/c/c1/The_Matrix_Poster.jpg",
  oscars: 4,
  oscarNominations: 4,
  awards: [
    { name: "Academy Awards (Oscars)", detail: "4 wins — Editing, Sound, Visual Effects", icon: "🏆" },
  ],
  synopsis: "A hacker discovers the shocking truth about reality and his role in a war against machines.",
},
{
  title: "The Silence of the Lambs",
  year: 1991,
  poster: "https://upload.wikimedia.org/wikipedia/en/8/86/The_Silence_of_the_Lambs_poster.jpg",
  oscars: 5,
  oscarNominations: 7,
  awards: [
    { name: "Academy Awards (Oscars)", detail: "5 wins — Best Picture, Actor, Actress, Director, Screenplay", icon: "🏆" },
  ],
  synopsis: "An FBI trainee seeks help from a cannibalistic serial killer to catch another murderer.",
},
{
  title: "No Country for Old Men",
  year: 2007,
  poster: "https://upload.wikimedia.org/wikipedia/en/8/8b/No_Country_for_Old_Men_poster.jpg",
  oscars: 4,
  oscarNominations: 8,
  awards: [
    { name: "Academy Awards (Oscars)", detail: "4 wins — Best Picture, Director, Supporting Actor, Screenplay", icon: "🏆" },
  ],
  synopsis: "Violence erupts after a hunter finds a drug deal gone wrong and takes the money.",
},
{
  title: "Slumdog Millionaire",
  year: 2008,
  poster: "https://upload.wikimedia.org/wikipedia/en/9/92/Slumdog_Millionaire_poster.png",
  oscars: 8,
  oscarNominations: 10,
  awards: [
    { name: "Academy Awards (Oscars)", detail: "8 wins — Best Picture, Director, Score + 5 more", icon: "🏆" },
  ],
  synopsis: "A Mumbai teen reflects on his life while competing on a game show.",
},
{
  title: "La La Land",
  year: 2016,
  poster: "https://upload.wikimedia.org/wikipedia/en/a/ab/La_La_Land_%28film%29.png",
  oscars: 6,
  oscarNominations: 14,
  awards: [
    { name: "Academy Awards (Oscars)", detail: "6 wins — Best Actress, Director, Score + 3 more", icon: "🏆" },
  ],
  synopsis: "A jazz musician and an aspiring actress fall in love while chasing their dreams.",
},
{
  title: "Mad Max: Fury Road",
  year: 2015,
  poster: "https://upload.wikimedia.org/wikipedia/en/6/6e/Mad_Max_Fury_Road.jpg",
  oscars: 6,
  oscarNominations: 10,
  awards: [
    { name: "Academy Awards (Oscars)", detail: "6 wins — Editing, Sound, Costume + 3 more", icon: "🏆" },
  ],
  synopsis: "In a post-apocalyptic wasteland, Max teams up with Furiosa to escape a tyrant.",
},
{
  title: "Black Panther",
  year: 2018,
  poster: "https://upload.wikimedia.org/wikipedia/en/d/d6/Black_Panther_%28film%29_poster.jpg",
  oscars: 3,
  oscarNominations: 7,
  awards: [
    { name: "Academy Awards (Oscars)", detail: "3 wins — Costume, Production Design, Score", icon: "🏆" },
  ],
  synopsis: "T'Challa returns home as king of Wakanda and faces a powerful enemy.",
},
{
  title: "Dune",
  year: 2021,
  poster: "https://upload.wikimedia.org/wikipedia/en/8/8e/Dune_%282021_film%29.jpg",
  oscars: 6,
  oscarNominations: 10,
  awards: [
    { name: "Academy Awards (Oscars)", detail: "6 wins — Cinematography, Sound, Visual Effects + 3 more", icon: "🏆" },
  ],
  synopsis: "A noble family becomes embroiled in a war for control of the desert planet Arrakis.",
},
{
  title: "The Revenant",
  year: 2015,
  poster: "https://upload.wikimedia.org/wikipedia/en/b/b6/The_Revenant_2015_film_poster.jpg",
  oscars: 3,
  oscarNominations: 12,
  awards: [
    { name: "Academy Awards (Oscars)", detail: "3 wins — Actor, Director, Cinematography", icon: "🏆" },
  ],
  synopsis: "A frontiersman fights for survival after being left for dead in the wilderness.",
}
];

// Sort by oscars descending
const sortedMovies = [...awardsData].sort((a, b) => b.oscars - a.oscars);

const getRankColor = (idx) => {
  if (idx === 0) return "#FFD700";
  if (idx === 1) return "#C0C0C0";
  if (idx === 2) return "#CD7F32";
  return null;
};

export default function Awards() {
  const [dark, setDark] = useState(true);
  const [expanded, setExpanded] = useState(null);

  const bg = dark ? "#0D0D0F" : "#F5F4F0";
  const text = dark ? "#F0EEE8" : "#111010";
  const subtext = dark ? "#888880" : "#666660";
  const cardBg = dark ? "#18181C" : "#FFFFFF";
  const cardBorder = dark ? "#2A2A30" : "#E5E5E0";
  const gold = dark ? "#C9B370" : "#8B6914";

  return (
    <div style={{
      minHeight: "100vh",
      background: bg,
      color: text,
      fontFamily: "'Georgia', 'Times New Roman', serif",
      transition: "background 0.4s ease, color 0.4s ease",
    }}>
      <style>{`
        .award-card { transition: all 0.3s ease; }
        .award-card:hover { transform: translateY(-3px); }
        @keyframes fadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
        .fade-in { animation: fadeIn 0.4s ease forwards; }
      `}</style>

      {/* NAV */}
      <nav style={{
        display: "flex", justifyContent: "space-between", alignItems: "center",
        padding: "20px 48px", borderBottom: `1px solid ${cardBorder}`,
        position: "sticky", top: 0, backdropFilter: "blur(16px)",
        background: dark ? "rgba(13,13,15,0.88)" : "rgba(245,244,240,0.88)", zIndex: 100,
      }}>
        <Link to="/" style={{ display: "flex", alignItems: "center", gap: "10px", textDecoration: "none", color: text }}>
          <span style={{ fontSize: "24px" }}>🎞️</span>
          <span style={{ fontSize: "22px", fontWeight: "bold", letterSpacing: "-0.5px", fontFamily: "'Georgia', serif" }}>CineScope</span>
        </Link>
        <div style={{ display: "flex", gap: "32px", alignItems: "center" }}>
          {["Home", "Movies", "TV Shows", "My List"].map(item => (
            <Link key={item} to="/" style={{
              color: subtext, textDecoration: "none", fontSize: "14px",
              letterSpacing: "0.5px", fontFamily: "system-ui, sans-serif", fontWeight: "500",
            }}>{item}</Link>
          ))}
          <span style={{
            color: gold, fontSize: "14px", letterSpacing: "0.5px",
            fontFamily: "system-ui, sans-serif", fontWeight: "700",
          }}>🏆 Awards</span>
          
<Link to="/kids" style={{
  color: subtext,
  textDecoration: "none",
  fontSize: "14px",
  letterSpacing: "0.5px",
  fontFamily: "system-ui, sans-serif",
  fontWeight: "500",
}}>🧒 Kids</Link>
          <button onClick={() => setDark(!dark)} style={{
            background: dark ? "#2A2A30" : "#E5E5E0", border: "none", borderRadius: "50px",
            padding: "8px 16px", cursor: "pointer", fontSize: "14px", color: text,
            display: "flex", alignItems: "center", gap: "6px", transition: "all 0.3s ease",
          }}>
            {dark ? "☀️ Light" : "🌙 Dark"}
          </button>
        </div>
      </nav>

      {/* HERO */}
      <section style={{ padding: "72px 48px 48px", borderBottom: `1px solid ${cardBorder}` }}>
        <p style={{
          fontSize: "12px", letterSpacing: "3px", color: subtext,
          fontFamily: "system-ui, sans-serif", fontWeight: "600",
          textTransform: "uppercase", marginBottom: "16px",
        }}>✦ The Greatest Films Ever Recognised</p>
        <h1 style={{
          fontSize: "clamp(40px, 5vw, 68px)", fontWeight: "normal",
          lineHeight: "1.08", letterSpacing: "-2px", margin: "0 0 20px",
        }}>
          Hall of Fame —<br />
          <em style={{ color: gold }}>Oscar Legends.</em>
        </h1>
        <p style={{
          fontSize: "17px", color: subtext, lineHeight: "1.7", maxWidth: "560px",
          fontFamily: "system-ui, sans-serif", margin: 0,
        }}>
          Films ranked by Academy Awards won. Click any card to reveal all major awards and honours received.
        </p>
      </section>

      {/* PODIUM — top 3 */}
      <section style={{ padding: "56px 48px 32px" }}>
        <p style={{
          fontSize: "11px", letterSpacing: "2.5px", color: subtext,
          fontFamily: "system-ui, sans-serif", fontWeight: "600",
          textTransform: "uppercase", marginBottom: "28px",
        }}>🥇 The Untouchable Trio — 11 Oscars Each</p>
        <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
          {sortedMovies.slice(0, 3).map((movie, idx) => (
            <div
              key={movie.title}
              className="award-card fade-in"
              onClick={() => setExpanded(expanded === movie.title ? null : movie.title)}
              style={{
                flex: "1 1 280px",
                background: cardBg,
                border: `2px solid ${getRankColor(idx)}`,
                borderRadius: "16px",
                overflow: "hidden",
                cursor: "pointer",
                boxShadow: `0 0 32px ${getRankColor(idx)}30`,
              }}
            >
              <div style={{ position: "relative" }}>
                <img src={movie.poster} alt={movie.title}
                  style={{ width: "100%", height: "320px", objectFit: "cover", display: "block" }}
                  onError={(e) => { e.target.style.display = "none"; }}
                />
                <div style={{
                  position: "absolute", top: "14px", left: "14px",
                  background: getRankColor(idx),
                  color: "#0D0D0F", borderRadius: "8px", padding: "6px 14px",
                  fontSize: "13px", fontWeight: "800", fontFamily: "system-ui, sans-serif",
                  letterSpacing: "0.5px",
                }}>
                  {idx === 0 ? "🥇" : idx === 1 ? "🥈" : "🥉"} #{idx + 1}
                </div>
                <div style={{
                  position: "absolute", top: "14px", right: "14px",
                  background: "rgba(0,0,0,0.85)", color: gold,
                  borderRadius: "8px", padding: "6px 12px",
                  fontSize: "13px", fontWeight: "800", fontFamily: "system-ui, sans-serif",
                }}>🏆 {movie.oscars}</div>
              </div>
              <div style={{ padding: "20px 22px 22px" }}>
                <h3 style={{
                  margin: "0 0 4px", fontSize: "18px", fontFamily: "'Georgia', serif",
                  letterSpacing: "-0.4px", lineHeight: "1.2",
                }}>{movie.title}</h3>
                <p style={{ margin: "0 0 12px", color: subtext, fontSize: "13px", fontFamily: "system-ui, sans-serif" }}>
                  {movie.year} · {movie.oscars}/{movie.oscarNominations} Oscar nominations
                </p>
                <p style={{ margin: "0 0 16px", color: subtext, fontSize: "13px", lineHeight: "1.6", fontFamily: "system-ui, sans-serif" }}>
                  {movie.synopsis}
                </p>
                {expanded === movie.title && (
                  <div className="fade-in" style={{ marginTop: "16px", borderTop: `1px solid ${cardBorder}`, paddingTop: "16px" }}>
                    {movie.awards.map(a => (
                      <div key={a.name} style={{ marginBottom: "12px" }}>
                        <p style={{ margin: "0 0 3px", fontSize: "13px", fontWeight: "700", fontFamily: "system-ui, sans-serif", color: text }}>
                          {a.icon} {a.name}
                        </p>
                        <p style={{ margin: 0, fontSize: "12px", color: subtext, fontFamily: "system-ui, sans-serif", lineHeight: "1.5" }}>
                          {a.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
                <p style={{ margin: 0, fontSize: "12px", color: gold, fontFamily: "system-ui, sans-serif", fontWeight: "600" }}>
                  {expanded === movie.title ? "▲ Show less" : "▼ Show all awards"}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* REST OF THE LIST */}
      <section style={{ padding: "8px 48px 80px" }}>
        <p style={{
          fontSize: "11px", letterSpacing: "2.5px", color: subtext,
          fontFamily: "system-ui, sans-serif", fontWeight: "600",
          textTransform: "uppercase", marginBottom: "24px",
        }}>The Rest of the Greats</p>

        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          {sortedMovies.slice(3).map((movie, idx) => (
            <div
              key={movie.title}
              className="award-card"
              onClick={() => setExpanded(expanded === movie.title ? null : movie.title)}
              style={{
                background: cardBg,
                border: `1px solid ${expanded === movie.title ? gold + "60" : cardBorder}`,
                borderRadius: "12px",
                padding: "0",
                cursor: "pointer",
                overflow: "hidden",
                boxShadow: expanded === movie.title ? `0 8px 32px rgba(0,0,0,0.2)` : "none",
              }}
            >
              <div style={{ display: "flex", gap: "0", alignItems: "stretch" }}>
                {/* Rank column */}
                <div style={{
                  minWidth: "64px", background: dark ? "#111114" : "#F0EFE8",
                  display: "flex", flexDirection: "column",
                  alignItems: "center", justifyContent: "center",
                  borderRight: `1px solid ${cardBorder}`,
                  padding: "20px 0",
                }}>
                  <p style={{ margin: 0, fontSize: "22px", fontWeight: "bold", fontFamily: "'Georgia', serif", color: gold }}>
                    #{idx + 4}
                  </p>
                </div>

                {/* Poster */}
                <img src={movie.poster} alt={movie.title}
                  style={{ width: "80px", height: "110px", objectFit: "cover", flexShrink: 0, alignSelf: "center", margin: "16px" }}
                  onError={(e) => { e.target.style.display = "none"; }}
                />

                {/* Info */}
                <div style={{ flex: 1, padding: "16px 20px 16px 0", display: "flex", flexDirection: "column", justifyContent: "center" }}>
                  <div style={{ display: "flex", alignItems: "baseline", gap: "12px", flexWrap: "wrap" }}>
                    <h3 style={{ margin: "0 0 4px", fontSize: "17px", fontFamily: "'Georgia', serif", letterSpacing: "-0.3px" }}>
                      {movie.title}
                    </h3>
                    <span style={{ color: subtext, fontSize: "13px", fontFamily: "system-ui, sans-serif" }}>{movie.year}</span>
                  </div>
                  <p style={{ margin: "0 0 10px", color: subtext, fontSize: "13px", fontFamily: "system-ui, sans-serif" }}>
                    {movie.synopsis}
                  </p>
                  <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
                    <span style={{
                      background: gold + "22", color: gold,
                      fontSize: "12px", padding: "3px 10px", borderRadius: "50px",
                      fontFamily: "system-ui, sans-serif", fontWeight: "700",
                    }}>🏆 {movie.oscars} Oscars</span>
                    {movie.awards.slice(1).map(a => (
                      <span key={a.name} style={{
                        background: dark ? "#2A2A30" : "#F0EFE8", color: subtext,
                        fontSize: "12px", padding: "3px 10px", borderRadius: "50px",
                        fontFamily: "system-ui, sans-serif",
                      }}>{a.icon} {a.name}</span>
                    ))}
                  </div>
                </div>

                {/* Toggle */}
                <div style={{
                  display: "flex", alignItems: "center", paddingRight: "20px",
                  color: gold, fontSize: "18px",
                }}>
                  {expanded === movie.title ? "▲" : "▼"}
                </div>
              </div>

              {/* Expanded awards detail */}
              {expanded === movie.title && (
                <div className="fade-in" style={{
                  borderTop: `1px solid ${cardBorder}`,
                  padding: "20px 24px",
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))",
                  gap: "16px",
                }}>
                  {movie.awards.map(a => (
                    <div key={a.name} style={{
                      background: dark ? "#111114" : "#F5F4F0",
                      borderRadius: "8px", padding: "14px 16px",
                      border: `1px solid ${cardBorder}`,
                    }}>
                      <p style={{ margin: "0 0 4px", fontSize: "13px", fontWeight: "700", fontFamily: "system-ui, sans-serif", color: text }}>
                        {a.icon} {a.name}
                      </p>
                      <p style={{ margin: 0, fontSize: "12px", color: subtext, fontFamily: "system-ui, sans-serif", lineHeight: "1.5" }}>
                        {a.detail}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{
        padding: "32px 48px", color: subtext, fontSize: "13px",
        borderTop: `1px solid ${cardBorder}`,
        fontFamily: "system-ui, sans-serif", display: "flex",
        justifyContent: "space-between", alignItems: "center",
      }}>
        <span>🎞️ CineScope — Made for BTech Project</span>
        <span>© 2026</span>
      </footer>
    </div>
  );
}