import { useState } from "react";
import { seedFirestore } from "../../services/seedFirestore";

function SeedPage() {
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  async function handleSeed() {
    setLoading(true);
    try {
      const msg = await seedFirestore();
      setResult(msg);
    } catch (err) {
      setResult("Error: " + err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex flex-col items-center justify-center py-20 gap-4">
      <h1 className="text-2xl font-bold">Seed Firestore</h1>
      <p className="text-base-content/60">Insertar los productos de ejemplo en Firestore.</p>
      <button onClick={handleSeed} disabled={loading} className="btn btn-primary">
        {loading ? "Insertando..." : "Poblar Firestore"}
      </button>
      {result && <p className="text-sm">{result}</p>}
    </div>
  );
}

export default SeedPage;
