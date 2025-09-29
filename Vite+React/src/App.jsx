import PostsList from "./PostsList.jsx";

export default function App() {
  return (
    <div className="container py-4">
      <h1 className="display-6 fw-bold mb-2">Publicaciones</h1>
      <p className="text-muted">
        Fuente:{" "}
        <a href="https://jsonplaceholder.typicode.com" target="_blank" rel="noreferrer">
          JSONPlaceholder
        </a>
      </p>

      {/* Segundo componente requerido */}
      <PostsList />
    </div>
  );
}
