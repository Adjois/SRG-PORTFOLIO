/**
 * Hidden on screen and formatted cleanly for 1-page industry-standard PDF/print output.
 */
export default function PrintableResume({ profile, about, credits, representation }) {
  const categories = ['Film', 'Television', 'Theatre'];

  return (
    <aside className="printable-resume" aria-hidden="true">
      <div className="print-header">
        <div>
          <h1>{profile.fullName}</h1>
          <div>
            {profile.union} · {profile.locations}
          </div>
        </div>
        <div className="print-header__meta">
          <div>{profile.email}</div>
          {representation[0] && (
            <div>
              {representation[0].agency} · {representation[0].phone}
            </div>
          )}
        </div>
      </div>

      <div className="print-stats">
        {profile.stats.map((stat) => (
          <span key={stat.label}>
            <strong>{stat.label}:</strong> {stat.value}
          </span>
        ))}
      </div>

      {categories.map((cat) => {
        const rows = credits.filter((c) => c.category === cat);
        if (rows.length === 0) return null;
        return (
          <div key={cat} className="print-section">
            <h2>{cat}</h2>
            <table className="print-table">
              <tbody>
                {rows.map((row, idx) => (
                  <tr key={`${row.title}-${idx}`}>
                    <td>
                      {row.title} ({row.year})
                    </td>
                    <td>{row.role}</td>
                    <td>{row.directorOrVenue}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );
      })}

      <div className="print-section">
        <h2>Training</h2>
        <table className="print-table">
          <tbody>
            {about.training.map((item) => (
              <tr key={item.institution}>
                <td>{item.institution}</td>
                <td>{item.detail}</td>
                <td>{item.year}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="print-section">
        <h2>Special Skills</h2>
        <div>{about.skills.join(' · ')}</div>
      </div>
    </aside>
  );
}
