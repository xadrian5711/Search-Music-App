import { useState, useEffect } from "react";
import RECORDS from "../assets/dataArray";

export default function Dashboard() {
  const [query, setQuery] = useState("");

  const filteredRecords = RECORDS.filter((record) => {
    return (
      record.title.toLowerCase().includes(query.toLowerCase()) ||
      record.artist.toLowerCase().includes(query.toLowerCase())
    );
  });

  useEffect(() => {
    if (query.trim() === "") {
      document.title = "Record Store";
    } else {
      document.title = `Searching: ${query}`;
    }
  }, [query]);

  return (
    <div style={{ padding: "20px", fontFamily: "sans-serif" }}>
      <h1>Music Search 🎵</h1>

      <input
        type="text"
        placeholder="Search by artist or album..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        style={{ padding: "8px", width: "300px", marginBottom: "20px" }}
      />

      <p>
        Showing results for: <strong>{query || "Everything"}</strong>
      </p>

      <ul>
        {filteredRecords.map((record) => (
          <li key={record.id}>
            <strong>{record.title}</strong> - {record.artist}
          </li>
        ))}
      </ul>

      {filteredRecords.length === 0 && <p>No records found.</p>}
    </div>
  );
}
