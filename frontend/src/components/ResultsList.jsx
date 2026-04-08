export default function ResultsList({ results }) {
  if (!Array.isArray(results) || results.length === 0) return null;

  return (
    <div>
      {results.map((item) => (
        <div key={item.id} style={{ marginBottom: "15px" }}>
          <h3>{item.title}</h3>
          <p>
            <strong>Category:</strong> {item.category}
          </p>
          <p>{item.description}</p>
          <p>
            <strong>Color:</strong> {item.color}
          </p>
        </div>
      ))}
    </div>
  );
}
