import React, { useEffect, useState } from "react";
import axios from "axios";

export default function VisitorList() {
  const [visitors, setVisitors] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchVisitors();
  }, []);

  async function fetchVisitors() {
    try {
      const res = await axios.get("http://localhost:8080/Visitor/all");
      setVisitors(res.data || []);
    } catch (err) {
      console.error("Fetch visitors error:", err);
      setVisitors([]);
    } finally {
      setLoading(false);
    }
  }

  const formatDate = (iso) => {
    if (!iso) return "-";
    // backend may return ISO or string for LocalDateTime; convert safely
    try {
      const d = new Date(iso);
      return isNaN(d.getTime()) ? iso : d.toLocaleString();
    } catch {
      return iso;
    }
  };

  if (loading) return <div>Loading visitors...</div>;

  return (
    <div style={{ padding: 16 }}>
      <h2>Visitors List</h2>
      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr>
            <th style={{ border: "1px solid #ddd", padding: 8 }}>ID</th>
            <th style={{ border: "1px solid #ddd", padding: 8 }}>Name</th>
            <th style={{ border: "1px solid #ddd", padding: 8 }}>Phone</th>
            <th style={{ border: "1px solid #ddd", padding: 8 }}>Whom</th>
            <th style={{ border: "1px solid #ddd", padding: 8 }}>Purpose</th>
            <th style={{ border: "1px solid #ddd", padding: 8 }}>Entry Time</th>
            <th style={{ border: "1px solid #ddd", padding: 8 }}>Exit Time</th>
            <th style={{ border: "1px solid #ddd", padding: 8 }}>Status</th>
            <th style={{ border: "1px solid #ddd", padding: 8 }}>Type</th>
          </tr>
        </thead>
        <tbody>
          {visitors.length === 0 ? (
            <tr>
              <td colSpan={9} style={{ textAlign: "center", padding: 12 }}>No visitors found</td>
            </tr>
          ) : (
            visitors.map((v) => (
              <tr key={v.id}>
                <td style={{ border: "1px solid #ddd", padding: 8 }}>{v.id}</td>
                <td style={{ border: "1px solid #ddd", padding: 8 }}>{v.name}</td>
                <td style={{ border: "1px solid #ddd", padding: 8 }}>{v.phone}</td>
                <td style={{ border: "1px solid #ddd", padding: 8 }}>{v.whomtomeet}</td>
                <td style={{ border: "1px solid #ddd", padding: 8 }}>{v.purpose}</td>
                <td style={{ border: "1px solid #ddd", padding: 8 }}>{formatDate(v.entrytime)}</td>
                <td style={{ border: "1px solid #ddd", padding: 8 }}>{formatDate(v.existtime)}</td>
                <td style={{ border: "1px solid #ddd", padding: 8 }}>{v.status}</td>
                <td style={{ border: "1px solid #ddd", padding: 8 }}>{v.visitortype}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
