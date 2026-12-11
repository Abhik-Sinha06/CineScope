// src/App.jsx
import { useState, useEffect, useRef } from "react";

const TMDB_API_KEY = "f0e5954895460348424673cc398ddb86";
const TMDB_BASE = "https://api.themoviedb.org/3";
const IMG_BASE = "https://image.tmdb.org/t/p/w500";

const ottPlatforms = [
  {
    id: 1,
    name: "Netflix",
    tagline: "Watch anywhere. Cancel anytime.",
    color: "#E50914",
    bg: "#141414",
    icon: "🎬",
    shows: ["Stranger Things", "Money Heist", "Wednesday"],
    movies: 5000,
    tag: "Most Popular",
  },
  {
    id: 2,
    name: "Prime Video",
    tagline: "Included with Prime. Endless entertainment.",
    color: "#00A8E1",
    bg: "#0F171E",
    icon: "📦",
    shows: ["The Boys", "Reacher", "Rings of Power"],
    movies: 4000,
    tag: "Best Value",
  },
  {
    id: 3,
    name: "Disney+ Hotstar",
    tagline: "Marvel, Star Wars, Disney — all in one.",
    color: "#1B6DB5",
    bg: "#08111F",
    icon: "⭐",
    shows: ["Loki", "Andor", "The Mandalorian"],
    movies: 3500,
    tag: "Family Friendly",
  },
  {
    id: 4,
    name: "Apple TV+",
    tagline: "Original stories. Extraordinary talent.",
    color: "#A2AAAD",
    bg: "#1C1C1E",
    icon: "🍎",
    shows: ["Severance", "Ted Lasso", "The Morning Show"],
    movies: 800,
    tag: "Award Winning",
  },
  {
    id: 5,
    name: "Hulu",
    tagline: "Live TV + on-demand. All together.",
    color: "#1CE783",
    bg: "#040405",
    icon: "📺",
    shows: ["The Bear", "Only Murders", "Handmaid's Tale"],
    movies: 3000,
    tag: "Live TV",
  },
  {
    id: 6,
    name: "ZEE5",
    tagline: "India ka entertainment hub.",
    color: "#7B2FF7",
    bg: "#100A1F",
    icon: "🇮🇳",
    shows: ["Bhaukaal", "Abhay", "Kaala Paani"],
    movies: 4500,
    tag: "Regional Content",
  },
];

const genres = ["All", "Action", "Drama", "Comedy", "Thriller", "Sci-Fi", "Romance", "Horror"];

export default function App() {
  const [dark, setDark] = useState(true);
  const [activeGenre, setActiveGenre] = useState("All");
  const [hoveredPlatform, setHoveredPlatform] = useState(null);
  const [trendingMovies, setTrendingMovies] = useState([]);
  const [trendingLoading, setTrendingLoading] = useState(true);
  const [trendingError, setTrendingError] = useState(null);
  const [hoveredMovie, setHoveredMovie] = useState(null);
  const scrollRef = useRef(null);

  useEffect(() => {
    const fetchTrending = async () => {
      try {
        setTrendingLoading(true);
        const res = await fetch(
          `${TMDB_BASE}/trending/movie/week?api_key=${TMDB_API_KEY}&language=en-US`
        );
        if (!res.ok) throw new Error("Failed to fetch trending movies");
        const data = await res.json();
        setTrendingMovies(data.results || []);
      } catch (err) {
        setTrendingError(err.message);
      } finally {
        setTrendingLoading(false);
      }
    };
    fetchTrending();
  }, []);

  const scroll = (dir) => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: dir * 320, behavior: "smooth" });
    }
  };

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

      {/* NAV */}
      <nav style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "20px 48px",
        borderBottom: `1px solid ${cardBorder}`,
        position: "sticky",
        top: 0,
        backdropFilter: "blur(16px)",
        background: dark ? "rgba(13,13,15,0.88)" : "rgba(245,244,240,0.88)",
        zIndex: 100,
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <span style={{ fontSize: "24px" }}>🎞️</span>
          <span style={{
            fontSize: "22px",
            fontWeight: "bold",
            letterSpacing: "-0.5px",
            fontFamily: "'Georgia', serif",
          }}>CineScope</span>
        </div>
        <div style={{ display: "flex", gap: "32px", alignItems: "center" }}>
          {["Home", "Movies", "TV Shows", "My List"].map(item => (
            <a key={item} href="#" style={{
              color: subtext,
              textDecoration: "none",
              fontSize: "14px",
              letterSpacing: "0.5px",
              fontFamily: "system-ui, sans-serif",
              fontWeight: "500",
            }}>{item}</a>
          ))}
          <button
            onClick={() => setDark(!dark)}
            style={{
              background: dark ? "#2A2A30" : "#E5E5E0",
              border: "none",
              borderRadius: "50px",
              padding: "8px 16px",
              cursor: "pointer",
              fontSize: "14px",
              color: text,
              display: "flex",
              alignItems: "center",
              gap: "6px",
              transition: "all 0.3s ease",
            }}
          >
            {dark ? "☀️ Light" : "🌙 Dark"}
          </button>
        </div>
      </nav>

      {/* HERO */}
      <section style={{
        padding: "80px 48px 60px",
        maxWidth: "900px",
      }}>
        <p style={{
          fontSize: "12px",
          letterSpacing: "3px",
          color: subtext,
          fontFamily: "system-ui, sans-serif",
          fontWeight: "600",
          textTransform: "uppercase",
          marginBottom: "20px",
        }}>✦ Your Personal Cinema Guide</p>

        <h1 style={{
          fontSize: "clamp(44px, 6vw, 72px)",
          fontWeight: "normal",
          lineHeight: "1.08",
          letterSpacing: "-2px",
          margin: "0 0 24px",
          fontFamily: "'Georgia', 'Times New Roman', serif",
        }}>
          Discover what to watch<br />
          <em style={{ color: gold }}>across every platform.</em>
        </h1>

        <p style={{
          fontSize: "18px",
          color: subtext,
          lineHeight: "1.7",
          maxWidth: "520px",
          fontFamily: "system-ui, sans-serif",
          fontWeight: "400",
          margin: "0 0 40px",
        }}>
          Stop scrolling endlessly. We curate the best movies and shows from Netflix, Prime, Hotstar, and more — so you just hit play.
        </p>

        <div style={{ display: "flex", gap: "12px" }}>
          <button style={{
            background: gold,
            color: "#0D0D0F",
            border: "none",
            borderRadius: "4px",
            padding: "14px 28px",
            fontSize: "14px",
            fontWeight: "700",
            cursor: "pointer",
            letterSpacing: "0.5px",
            fontFamily: "system-ui, sans-serif",
          }}>Browse Movies →</button>
          <button style={{
            background: "transparent",
            color: text,
            border: `1px solid ${cardBorder}`,
            borderRadius: "4px",
            padding: "14px 28px",
            fontSize: "14px",
            fontWeight: "500",
            cursor: "pointer",
            letterSpacing: "0.5px",
            fontFamily: "system-ui, sans-serif",
          }}>Explore Shows</button>
        </div>
      </section>

      {/* GENRE FILTER */}
      <section style={{ padding: "0 48px 40px" }}>
        <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
          {genres.map(g => (
            <button
              key={g}
              onClick={() => setActiveGenre(g)}
              style={{
                background: activeGenre === g ? gold : "transparent",
                color: activeGenre === g ? "#0D0D0F" : subtext,
                border: `1px solid ${activeGenre === g ? "transparent" : cardBorder}`,
                borderRadius: "50px",
                padding: "7px 18px",
                fontSize: "13px",
                cursor: "pointer",
                fontFamily: "system-ui, sans-serif",
                fontWeight: "500",
                transition: "all 0.2s ease",
              }}
            >{g}</button>
          ))}
        </div>
      </section>

      {/* ── TRENDING MOVIES ── */}
      <section style={{ padding: "0 0 64px" }}>
        {/* Section header */}
        <div style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "baseline",
          padding: "0 48px",
          marginBottom: "24px",
        }}>
          <div>
            <h2 style={{
              fontSize: "28px",
              fontWeight: "normal",
              letterSpacing: "-0.8px",
              margin: "0 0 6px",
              fontFamily: "'Georgia', serif",
            }}>🔥 Trending This Week</h2>
            <p style={{
              color: subtext,
              fontSize: "14px",
              fontFamily: "system-ui, sans-serif",
              margin: 0,
            }}>Live data from TMDB · Updated weekly</p>
          </div>
          <div style={{ display: "flex", gap: "8px" }}>
            <button
              onClick={() => scroll(-1)}
              style={{
                background: cardBg,
                border: `1px solid ${cardBorder}`,
                borderRadius: "50%",
                width: "38px",
                height: "38px",
                cursor: "pointer",
                color: text,
                fontSize: "16px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                transition: "all 0.2s ease",
              }}
            >‹</button>
            <button
              onClick={() => scroll(1)}
              style={{
                background: cardBg,
                border: `1px solid ${cardBorder}`,
                borderRadius: "50%",
                width: "38px",
                height: "38px",
                cursor: "pointer",
                color: text,
                fontSize: "16px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                transition: "all 0.2s ease",
              }}
            >›</button>
          </div>
        </div>

        {/* Scroll container */}
        {trendingLoading && (
          <div style={{
            padding: "0 48px",
            display: "flex",
            gap: "16px",
          }}>
            {[...Array(6)].map((_, i) => (
              <div key={i} style={{
                minWidth: "180px",
                height: "270px",
                background: cardBg,
                borderRadius: "10px",
                border: `1px solid ${cardBorder}`,
                animation: "pulse 1.5s ease-in-out infinite",
                opacity: 0.6,
              }} />
            ))}
          </div>
        )}

        {trendingError && (
          <div style={{ padding: "0 48px", color: "#E50914", fontFamily: "system-ui, sans-serif", fontSize: "14px" }}>
            ⚠️ Could not load trending movies: {trendingError}
          </div>
        )}

        {!trendingLoading && !trendingError && (
          <div
            ref={scrollRef}
            style={{
              display: "flex",
              gap: "16px",
              overflowX: "auto",
              padding: "8px 48px 16px",
              scrollbarWidth: "none",
              msOverflowStyle: "none",
              cursor: "grab",
            }}
          >
            {trendingMovies.map((movie, idx) => (
              <div
                key={movie.id}
                onMouseEnter={() => setHoveredMovie(movie.id)}
                onMouseLeave={() => setHoveredMovie(null)}
                style={{
                  minWidth: "180px",
                  borderRadius: "10px",
                  overflow: "hidden",
                  border: `1px solid ${hoveredMovie === movie.id ? gold + "80" : cardBorder}`,
                  background: cardBg,
                  cursor: "pointer",
                  transition: "all 0.3s ease",
                  transform: hoveredMovie === movie.id ? "translateY(-6px) scale(1.02)" : "none",
                  boxShadow: hoveredMovie === movie.id ? `0 16px 40px rgba(0,0,0,0.4)` : "none",
                  position: "relative",
                  flexShrink: 0,
                }}
              >
                {/* Rank badge */}
                <div style={{
                  position: "absolute",
                  top: "10px",
                  left: "10px",
                  background: gold,
                  color: "#0D0D0F",
                  borderRadius: "4px",
                  padding: "2px 8px",
                  fontSize: "11px",
                  fontWeight: "800",
                  fontFamily: "system-ui, sans-serif",
                  zIndex: 2,
                  letterSpacing: "0.5px",
                }}>#{idx + 1}</div>

                {/* Poster */}
                {movie.poster_path ? (
                  <img
                    src={`${IMG_BASE}${movie.poster_path}`}
                    alt={movie.title}
                    style={{
                      width: "100%",
                      height: "270px",
                      objectFit: "cover",
                      display: "block",
                    }}
                  />
                ) : (
                  <div style={{
                    width: "100%",
                    height: "270px",
                    background: dark ? "#2A2A30" : "#E5E5E0",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "40px",
                  }}>🎬</div>
                )}

                {/* Info overlay on hover */}
                <div style={{
                  position: "absolute",
                  bottom: 0,
                  left: 0,
                  right: 0,
                  background: "linear-gradient(transparent, rgba(0,0,0,0.92))",
                  padding: "24px 12px 12px",
                  opacity: hoveredMovie === movie.id ? 1 : 0,
                  transition: "opacity 0.3s ease",
                }}>
                  <p style={{
                    margin: "0 0 4px",
                    fontSize: "12px",
                    fontFamily: "system-ui, sans-serif",
                    color: "#fff",
                    fontWeight: "600",
                    lineHeight: "1.3",
                  }}>{movie.title}</p>
                  <p style={{
                    margin: 0,
                    fontSize: "11px",
                    color: gold,
                    fontFamily: "system-ui, sans-serif",
                  }}>⭐ {movie.vote_average?.toFixed(1)} · {movie.release_date?.split("-")[0]}</p>
                </div>

                {/* Title below card */}
                <div style={{ padding: "10px 12px 12px" }}>
                  <p style={{
                    margin: "0 0 3px",
                    fontSize: "13px",
                    fontFamily: "'Georgia', serif",
                    fontWeight: "bold",
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    color: text,
                  }}>{movie.title}</p>
                  <p style={{
                    margin: 0,
                    fontSize: "11px",
                    color: subtext,
                    fontFamily: "system-ui, sans-serif",
                  }}>⭐ {movie.vote_average?.toFixed(1)} · {movie.release_date?.split("-")[0]}</p>
                </div>
              </div>
            ))}
          </div>
        )}

        <style>{`
          div::-webkit-scrollbar { display: none; }
          @keyframes pulse {
            0%, 100% { opacity: 0.4; }
            50% { opacity: 0.8; }
          }
        `}</style>
      </section>

      {/* STREAMING PLATFORMS */}
      <section style={{ padding: "0 48px 80px" }}>
        <div style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "baseline",
          marginBottom: "32px",
        }}>
          <div>
            <h2 style={{
              fontSize: "28px",
              fontWeight: "normal",
              letterSpacing: "-0.8px",
              margin: "0 0 6px",
              fontFamily: "'Georgia', serif",
            }}>Streaming Platforms</h2>
            <p style={{
              color: subtext,
              fontSize: "14px",
              fontFamily: "system-ui, sans-serif",
              margin: 0,
            }}>Compare and pick the right platform for you</p>
          </div>
          <a href="#" style={{
            color: gold,
            fontSize: "13px",
            textDecoration: "none",
            fontFamily: "system-ui, sans-serif",
            fontWeight: "600",
            letterSpacing: "0.5px",
          }}>View All →</a>
        </div>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))",
          gap: "20px",
        }}>
          {ottPlatforms.map(platform => (
            <div
              key={platform.id}
              onMouseEnter={() => setHoveredPlatform(platform.id)}
              onMouseLeave={() => setHoveredPlatform(null)}
              style={{
                background: cardBg,
                border: `1px solid ${hoveredPlatform === platform.id ? platform.color + "60" : cardBorder}`,
                borderRadius: "12px",
                padding: "28px",
                cursor: "pointer",
                transition: "all 0.3s ease",
                transform: hoveredPlatform === platform.id ? "translateY(-4px)" : "none",
                boxShadow: hoveredPlatform === platform.id
                  ? `0 12px 40px ${platform.color}20`
                  : "none",
                position: "relative",
                overflow: "hidden",
              }}
            >
              <div style={{
                position: "absolute",
                top: 0,
                left: 0,
                right: 0,
                height: "3px",
                background: platform.color,
                borderRadius: "12px 12px 0 0",
              }} />

              <div style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-start",
                marginBottom: "16px",
              }}>
                <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                  <span style={{ fontSize: "32px" }}>{platform.icon}</span>
                  <div>
                    <h3 style={{
                      margin: 0,
                      fontSize: "18px",
                      fontFamily: "'Georgia', serif",
                      fontWeight: "bold",
                      letterSpacing: "-0.3px",
                    }}>{platform.name}</h3>
                    <p style={{
                      margin: "2px 0 0",
                      fontSize: "12px",
                      color: subtext,
                      fontFamily: "system-ui, sans-serif",
                    }}>{platform.movies.toLocaleString()}+ titles</p>
                  </div>
                </div>
                <span style={{
                  background: platform.color + "22",
                  color: platform.color,
                  fontSize: "11px",
                  padding: "4px 10px",
                  borderRadius: "50px",
                  fontFamily: "system-ui, sans-serif",
                  fontWeight: "600",
                  letterSpacing: "0.3px",
                  whiteSpace: "nowrap",
                }}>{platform.tag}</span>
              </div>

              <p style={{
                color: subtext,
                fontSize: "13px",
                lineHeight: "1.6",
                fontFamily: "system-ui, sans-serif",
                margin: "0 0 20px",
              }}>{platform.tagline}</p>

              <div>
                <p style={{
                  color: subtext,
                  fontSize: "11px",
                  letterSpacing: "1.5px",
                  textTransform: "uppercase",
                  fontFamily: "system-ui, sans-serif",
                  fontWeight: "600",
                  margin: "0 0 10px",
                }}>Popular Shows</p>
                <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
                  {platform.shows.map(show => (
                    <span key={show} style={{
                      background: dark ? "#2A2A30" : "#F0EFE8",
                      color: text,
                      fontSize: "12px",
                      padding: "5px 10px",
                      borderRadius: "4px",
                      fontFamily: "system-ui, sans-serif",
                    }}>{show}</span>
                  ))}
                </div>
              </div>

              <button style={{
                marginTop: "20px",
                width: "100%",
                background: "transparent",
                border: `1px solid ${platform.color}50`,
                color: platform.color,
                borderRadius: "6px",
                padding: "10px",
                fontSize: "13px",
                cursor: "pointer",
                fontFamily: "system-ui, sans-serif",
                fontWeight: "600",
                letterSpacing: "0.3px",
                transition: "all 0.2s ease",
              }}>Explore {platform.name} →</button>
            </div>
          ))}
        </div>
      </section>

      {/* STATS STRIP */}
      <section style={{
        borderTop: `1px solid ${cardBorder}`,
        borderBottom: `1px solid ${cardBorder}`,
        padding: "40px 48px",
        display: "flex",
        gap: "48px",
        flexWrap: "wrap",
      }}>
        {[
          { num: "20,000+", label: "Movies & Shows" },
          { num: "6", label: "Platforms Covered" },
          { num: "50+", label: "Genres Available" },
          { num: "100%", label: "Free to Browse" },
        ].map(stat => (
          <div key={stat.label}>
            <p style={{
              fontSize: "36px",
              fontFamily: "'Georgia', serif",
              fontWeight: "bold",
              margin: "0 0 4px",
              color: gold,
              letterSpacing: "-1px",
            }}>{stat.num}</p>
            <p style={{
              color: subtext,
              fontSize: "13px",
              margin: 0,
              fontFamily: "system-ui, sans-serif",
              letterSpacing: "0.3px",
            }}>{stat.label}</p>
          </div>
        ))}
      </section>

      {/* FOOTER */}
      <footer style={{
        padding: "32px 48px",
        color: subtext,
        fontSize: "13px",
        fontFamily: "system-ui, sans-serif",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}>
        <span>🎞️ CineScope — Made for BTech Project</span>
        <span>© 2026</span>
      </footer>
    </div>
  );
}