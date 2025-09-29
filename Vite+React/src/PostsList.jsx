import { useEffect, useState } from "react";

export default function PostsList() {
  // 1) Estado: posts inicia como arreglo vacío
  const [posts, setPosts] = useState([]);

  // (Extras útiles pero sencillos)
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // 2) Efecto: llamar a la API al montar el componente
  useEffect(() => {
    let alive = true;

    (async () => {
      try {
        setLoading(true);
        setError("");

        const res = await fetch("https://jsonplaceholder.typicode.com/posts");
        if (!res.ok) throw new Error("Error HTTP " + res.status);

        const data = await res.json();
        if (alive) setPosts(data); // 3) Guardar respuesta en el estado 'posts'
      } catch (e) {
        if (alive) setError(e.message || "Ocurrió un error");
      } finally {
        if (alive) setLoading(false);
      }
    })();

    return () => (alive = false);
  }, []);

  // 4) Render dinámico: títulos y cuerpos
  if (loading)
    return (
      <div className="d-flex align-items-center gap-2">
        <div className="spinner-border" role="status" aria-hidden="true"></div>
        <strong>Cargando publicaciones...</strong>
      </div>
    );

  if (error) return <div className="alert alert-danger">Error: {error}</div>;

  return (
    <ul className="list-group">
      {posts.map((p) => (
        <li key={p.id} className="list-group-item">
          <h6 className="mb-1">{p.title}</h6>
          <p className="mb-0">{p.body}</p>
        </li>
      ))}
    </ul>
  );
}
