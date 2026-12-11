import { useState, useEffect, useRef, useCallback } from "react";
import { Link } from "react-router-dom";

const TMDB_API_KEY = "f0e5954895460348424673cc398ddb86";
const TMDB_BASE = "https://api.themoviedb.org/3";
const IMG_BASE = "https://image.tmdb.org/t/p/w400";

const EXCLUDE_GENRES = "27,53,80,10752";

async function fetchKidsMovies(page = 1) {
  const url =
    `${TMDB_BASE}/discover/movie` +
    `?api_key=${TMDB_API_KEY}` +
    `&certification_country=US` +
    `&certification.lte=PG` +
    `&without_genres=${EXCLUDE_GENRES}` +
    `&sort_by=popularity.desc` +
    `&include_adult=false` +
    `&vote_count.gte=100` +
    `&page=${page}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error("Failed to fetch kids movies");
  return res.json();
}

const AGE_BADGE_COLOR = { G: "#22c55e", PG: "#3b82f6" };

export default function Kids() {
  const [dark, setDark] = useState(true);
  const [movies, setMovies] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [hoveredMovie, setHoveredMovie] = useState(null);
  const loaderRef = useRef(null);

  const bg = dark ? "#0D0D0F" : "#F5F4F0";
  const text = dark ? "#F0EEE8" : "#111010";
  const subtext = dark ? "#888880" : "#666660";
  const cardBg = dark ? "#18181C" : "#FFFFFF";
  const cardBorder = dark ? "#2A2A30" : "#E5E5E0";
  const gold = dark ? "#C9B370" : "#8B6914";

  // Fetch a page and append
  const loadPage = useCallback(async (pageNum) => {
    if (loading) return;
    setLoading(true);
    setError(null);
    try {
      const data = await fetchKidsMovies(pageNum);
      setMovies(prev => {
        const existingIds = new Set(prev.map(m => m.id));
        const fresh = data.results.filter(m => !existingIds.has(m.id));
        return [...prev, ...fresh];
      });
      setTotalPages(data.total_pages);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [loading]);

  // Initial load
  useEffect(() => {
    loadPage(1);
  }, []); // eslint-disable-line

  // Intersection observer for infinite scroll
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (
          entries[0].isIntersecting &&
          !loading &&
          (totalPages === null || page < totalPages)
        ) {
          const nextPage = page + 1;
          setPage(nextPage);
          loadPage(nextPage);
        }
      },
      { threshold: 0.1 }
    );
    const el = loaderRef.current;
    if (el) observer.observe(el);
    return () => { if (el) observer.unobserve(el); };
  }, [loading, page, totalPages, loadPage]);

  return (
    <div style={{
      minHeight: "100vh",
      background: bg,
      color: text,
      fontFamily: "'Georgia', 'Times New Roman', serif",
      transition: "background 0.4s ease, color 0.4s ease",
    }}>
      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(16px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .kid-card {
          animation: fadeInUp 0.4s ease forwards;
          transition: transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease;
        }
        .kid-card:hover { transform: translateY(-6px) scale(1.02); }
        .spin {
          display: inline-block;
          animation: spin 1s linear infinite;
        }
        @keyframes spin { to { transform: rotate(360deg); } }
        div::-webkit-scrollbar { display: none; }
      `}</style>

      {/* NAV */}
      <nav style={{
        display: "flex", justifyContent: "space-between", alignItems: "center",
        padding: "20px 48px", borderBottom: `1px solid ${cardBorder}`,
        position: "sticky", top: 0, backdropFilter: "blur(16px)",
        background: dark ? "rgba(13,13,15,0.88)" : "rgba(245,244,240,0.88)",
        zIndex: 100,
      }}>
        <Link to="/" style={{ display: "flex", alignItems: "center", gap: "10px", textDecoration: "none", color: text }}>
          <span style={{ fontSize: "24px" }}>🎞️</span>
          <span style={{ fontSize: "22px", fontWeight: "bold", letterSpacing: "-0.5px", fontFamily: "'Georgia', serif" }}>
            CineScope
          </span>
        </Link>
        <div style={{ display: "flex", gap: "32px", alignItems: "center" }}>
          {["Home", "Movies", "TV Shows", "My List"].map(item => (
            <Link key={item} to="/" style={{
              color: subtext, textDecoration: "none", fontSize: "14px",
              letterSpacing: "0.5px", fontFamily: "system-ui, sans-serif", fontWeight: "500",
            }}>{item}</Link>
          ))}
          <Link to="/awards" style={{
            color: subtext, textDecoration: "none", fontSize: "14px",
            letterSpacing: "0.5px", fontFamily: "system-ui, sans-serif", fontWeight: "500",
          }}>🏆 Awards</Link>
          <span style={{
            color: "#f97316", fontSize: "14px", letterSpacing: "0.5px",
            fontFamily: "system-ui, sans-serif", fontWeight: "700",
          }}>🧒 Kids</span>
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
      <section style={{
        padding: "72px 48px 48px",
        borderBottom: `1px solid ${cardBorder}`,
        background: dark
          ? "linear-gradient(135deg, #0D0D0F 60%, #1a1205 100%)"
          : "linear-gradient(135deg, #F5F4F0 60%, #fff8e7 100%)",
      }}>
        <p style={{
          fontSize: "12px", letterSpacing: "3px", color: subtext,
          fontFamily: "system-ui, sans-serif", fontWeight: "600",
          textTransform: "uppercase", marginBottom: "16px",
        }}>✦ Safe for All Ages · G & PG Rated</p>
        <h1 style={{
          fontSize: "clamp(40px, 5vw, 68px)", fontWeight: "normal",
          lineHeight: "1.08", letterSpacing: "-2px", margin: "0 0 20px",
        }}>
          Movies for<br />
          <em style={{ color: "#f97316" }}>Little Adventurers.</em>
        </h1>
        <p style={{
          fontSize: "17px", color: subtext, lineHeight: "1.7",
          maxWidth: "540px", fontFamily: "system-ui, sans-serif", margin: "0 0 28px",
        }}>
          Curated directly from TMDB — only G & PG certified titles. No gore, no adult themes. Scroll endlessly to discover more.
        </p>
        <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
          {["🎬 Animated", "😂 Comedy", "🦁 Adventure", "🤖 Family Sci-Fi", "🎵 Musical"].map(tag => (
            <span key={tag} style={{
              background: dark ? "#2A2A30" : "#F0EFE8",
              color: subtext, fontSize: "13px", padding: "6px 14px",
              borderRadius: "50px", fontFamily: "system-ui, sans-serif",
            }}>{tag}</span>
          ))}
        </div>
      </section>

      {/* STATS BAR */}
      <div style={{
        padding: "16px 48px",
        borderBottom: `1px solid ${cardBorder}`,
        display: "flex", gap: "32px", alignItems: "center",
        background: dark ? "#111114" : "#F0EFE8",
      }}>
        <span style={{ color: subtext, fontSize: "13px", fontFamily: "system-ui, sans-serif" }}>
          🎞️ <strong style={{ color: text }}>{movies.length}</strong> movies loaded
        </span>
        <span style={{ color: subtext, fontSize: "13px", fontFamily: "system-ui, sans-serif" }}>
          📡 Live from TMDB · Scroll for more
        </span>
        <span style={{
          background: "#22c55e22", color: "#22c55e", fontSize: "12px",
          padding: "3px 10px", borderRadius: "50px",
          fontFamily: "system-ui, sans-serif", fontWeight: "700",
        }}>G Rated</span>
        <span style={{
          background: "#3b82f622", color: "#3b82f6", fontSize: "12px",
          padding: "3px 10px", borderRadius: "50px",
          fontFamily: "system-ui, sans-serif", fontWeight: "700",
        }}>PG Rated</span>
      </div>

      {/* MOVIE GRID */}
      <section style={{ padding: "40px 48px" }}>
        {error && (
          <div style={{
            color: "#E50914", fontFamily: "system-ui, sans-serif",
            fontSize: "14px", marginBottom: "24px",
          }}>⚠️ {error}</div>
        )}

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))",
          gap: "20px",
        }}>
          {movies.map((movie, idx) => (
            <div
              key={`${movie.id}-${idx}`}
              className="kid-card"
              onMouseEnter={() => setHoveredMovie(movie.id)}
              onMouseLeave={() => setHoveredMovie(null)}
              style={{
                background: cardBg,
                border: `1px solid ${hoveredMovie === movie.id ? "#f9731660" : cardBorder}`,
                borderRadius: "12px",
                overflow: "hidden",
                cursor: "pointer",
                position: "relative",
                boxShadow: hoveredMovie === movie.id
                  ? "0 16px 40px rgba(249,115,22,0.15)"
                  : "none",
                animationDelay: `${(idx % 20) * 0.03}s`,
                animationFillMode: "both",
              }}
            >
              {/* Poster */}
              {movie.poster_path ? (
                <img
                  src={`${IMG_BASE}${movie.poster_path}`}
                  alt={movie.title}
                  loading="lazy"
                  style={{ width: "100%", height: "260px", objectFit: "cover", display: "block" }}
                />
              ) : (
                <div style={{
                  width: "100%", height: "260px",
                  background: dark ? "#2A2A30" : "#E5E5E0",
                  display: "flex", alignItems: "center",
                  justifyContent: "center", fontSize: "48px",
                }}>🎬</div>
              )}

              {/* Rating badge */}
              <div style={{
                position: "absolute", top: "10px", right: "10px",
                background: movie.adult === false && movie.vote_average > 7
                  ? AGE_BADGE_COLOR["G"]
                  : AGE_BADGE_COLOR["PG"],
                color: "#fff", borderRadius: "4px",
                padding: "2px 7px", fontSize: "10px",
                fontWeight: "800", fontFamily: "system-ui, sans-serif",
                letterSpacing: "0.5px",
              }}>
                {movie.vote_average >= 7.5 ? "G" : "PG"}
              </div>

              {/* Hover overlay */}
              <div style={{
                position: "absolute", bottom: 0, left: 0, right: 0,
                background: "linear-gradient(transparent, rgba(0,0,0,0.95))",
                padding: "32px 12px 12px",
                opacity: hoveredMovie === movie.id ? 1 : 0,
                transition: "opacity 0.3s ease",
              }}>
                <p style={{
                  margin: "0 0 4px", fontSize: "12px", color: "#fff",
                  fontWeight: "600", fontFamily: "system-ui, sans-serif", lineHeight: "1.3",
                }}>{movie.title}</p>
                <p style={{ margin: 0, fontSize: "11px", color: "#f97316", fontFamily: "system-ui, sans-serif" }}>
                  ⭐ {movie.vote_average?.toFixed(1)} · {movie.release_date?.split("-")[0]}
                </p>
              </div>

              {/* Card info */}
              <div style={{ padding: "10px 12px 13px" }}>
                <p style={{
                  margin: "0 0 3px", fontSize: "13px",
                  fontFamily: "'Georgia', serif", fontWeight: "bold",
                  whiteSpace: "nowrap", overflow: "hidden",
                  textOverflow: "ellipsis", color: text,
                }}>{movie.title}</p>
                <p style={{
                  margin: 0, fontSize: "11px", color: subtext,
                  fontFamily: "system-ui, sans-serif",
                }}>⭐ {movie.vote_average?.toFixed(1)} · {movie.release_date?.split("-")[0]}</p>
              </div>
            </div>
          ))}

          {/* Skeleton loaders while fetching */}
          {loading && [...Array(10)].map((_, i) => (
            <div key={`skel-${i}`} style={{
              background: cardBg, border: `1px solid ${cardBorder}`,
              borderRadius: "12px", overflow: "hidden",
            }}>
              <div style={{
                width: "100%", height: "260px",
                background: dark ? "#2A2A30" : "#E5E5E0",
                animation: "pulse 1.5s ease-in-out infinite",
              }} />
              <div style={{ padding: "10px 12px 13px" }}>
                <div style={{
                  height: "14px", width: "80%", borderRadius: "4px",
                  background: dark ? "#2A2A30" : "#E5E5E0",
                  marginBottom: "8px",
                  animation: "pulse 1.5s ease-in-out infinite",
                }} />
                <div style={{
                  height: "11px", width: "50%", borderRadius: "4px",
                  background: dark ? "#2A2A30" : "#E5E5E0",
                  animation: "pulse 1.5s ease-in-out infinite",
                }} />
              </div>
            </div>
          ))}
        </div>

        {/* Invisible trigger element for IntersectionObserver */}
        <div ref={loaderRef} style={{ height: "60px", marginTop: "20px", display: "flex", alignItems: "center", justifyContent: "center" }}>
          {loading && (
            <span style={{ color: subtext, fontSize: "13px", fontFamily: "system-ui, sans-serif" }}>
              <span className="spin" style={{ marginRight: "8px" }}>⏳</span>
              Loading more movies...
            </span>
          )}
          {!loading && totalPages && page >= totalPages && (
            <span style={{ color: subtext, fontSize: "13px", fontFamily: "system-ui, sans-serif" }}>
              ✅ You've seen them all — {movies.length} kids movies!
            </span>
          )}
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{
        padding: "32px 48px", color: subtext, fontSize: "13px",
        borderTop: `1px solid ${cardBorder}`, fontFamily: "system-ui, sans-serif",
        display: "flex", justifyContent: "space-between", alignItems: "center",
      }}>
        <span>🎞️ CineScope — Made for BTech Project</span>
        <span>© 2026</span>
      </footer>

      <style>{`
        @keyframes pulse { 0%, 100% { opacity: 0.4; } 50% { opacity: 0.8; } }
      `}</style>
    </div>
  );
}