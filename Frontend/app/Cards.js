
import Link from "next/link";

export default function Cards({ items }) {
  return (
    <div className="grid project-grid">
      {items.map((p, index) => (
        <Link
          key={p.slug}
          href={`/work/${p.slug}`}
          className="card project-card"
        >
          <div
            className={`project-visual ${
              p.type === "Video" ? "video-visual" : "excel-visual"
            }`}
          >
            {p.type === "Video" ? (
              <>
                <div className="video-window">
                  <span className="window-dot"></span>
                  <span className="window-dot"></span>
                  <span className="window-dot"></span>
                  <div className="video-play">▶</div>
                </div>
                <span className="visual-label">VIDEO EDITING</span>
              </>
            ) : (
              <>
                <div className="excel-sheet">
                  <div className="sheet-header">
                    <span>A</span>
                    <span>B</span>
                    <span>C</span>
                  </div>
                  <div className="sheet-row">
                    <span></span><span></span><span></span>
                  </div>
                  <div className="sheet-row">
                    <span></span><span></span><span></span>
                  </div>
                  <div className="sheet-row">
                    <span></span><span></span><span></span>
                  </div>
                </div>
                <span className="visual-label">EXCEL DATA</span>
              </>
            )}
            <span className="project-count">
              {String(index + 1).padStart(2, "0")}
            </span>
          </div>

          <div className="project-card-content">
            <div className="project-meta">
              <span>{p.type === "Video" ? "VIDEO" : "SPREADSHEET"}</span>
              <span>VIEW PROJECT ↗</span>
            </div>

            <h3>{p.title}</h3>
            <p>{p.text}</p>
          </div>
        </Link>
      ))}
    </div>
  );
}
