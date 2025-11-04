import { useParams, useSearchParams } from "react-router-dom";
import { useEffect, useState } from "react";
import "./Dashboard.css";

export default function Dashboard() {
  const { id } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();

  const [articles, setArticles] = useState([]);
  const [currentPage, setCurrentPage] = useState(
    parseInt(searchParams.get("page")) || 1
  );
  const articlesPerPage = 3;

  useEffect(() => {
    const storedArticles = JSON.parse(localStorage.getItem("articles")) || [];
    setArticles(storedArticles);
  }, []);

  useEffect(() => {
    setSearchParams({ page: currentPage });
  }, [currentPage, setSearchParams]);

  const totalPages = Math.ceil(articles.length / articlesPerPage);
  const startIndex = (currentPage - 1) * articlesPerPage;
  const currentArticles = articles.slice(
    startIndex,
    startIndex + articlesPerPage
  );

  const handleNext = () =>
    currentPage < totalPages && setCurrentPage((p) => p + 1);
  const handlePrev = () => currentPage > 1 && setCurrentPage((p) => p - 1);

  return (
    <section className="dashboard">
      <h1>Welcome User {id}</h1>
      <h2>Your Articles</h2>

      {articles.length === 0 ? (
        <p>No articles yet. Go write one!</p>
      ) : (
        <>
          <ul className="article-list">
            {currentArticles.map((a, index) => (
              <li key={index} className="article-item">
                <strong>{a.title}</strong>: {a.content}
              </li>
            ))}
          </ul>

          <div className="pagination">
            <button onClick={handlePrev} disabled={currentPage === 1}>
              ◀ Prev
            </button>
            <span>
              Page {currentPage} of {totalPages}
            </span>
            <button onClick={handleNext} disabled={currentPage === totalPages}>
              Next ▶
            </button>
          </div>
        </>
      )}
    </section>
  );
}
