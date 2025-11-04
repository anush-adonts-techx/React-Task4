import { useState } from "react";
import "./WriteArticle.css";

export default function WriteArticle() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const handleSave = () => {
    if (!title || !content) {
      alert("Please fill in all fields!");
      return;
    }

    const articles = JSON.parse(localStorage.getItem("articles")) || [];
    articles.push({ title, content });
    localStorage.setItem("articles", JSON.stringify(articles));

    setTitle("");
    setContent("");
    alert("Article saved!");
  };

  return (
    <section className="write-article">
      <h1>Write an Article</h1>
      <input
        type="text"
        placeholder="Article title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <textarea
        placeholder="Write your article..."
        value={content}
        onChange={(e) => setContent(e.target.value)}
        rows="5"
      />
      <button onClick={handleSave}>Save</button>
    </section>
  );
}
