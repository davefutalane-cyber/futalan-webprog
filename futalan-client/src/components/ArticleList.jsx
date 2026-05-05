import { Link } from "react-router-dom";
import Button from "./Button";

const ArticleList = ({ articles }) => {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {articles.map((article, index) => (
        <article
          key={article.name}
          className="rounded-2xl border border-white/10 bg-[#081018]/90 p-4 shadow-lg"
        >
          {/* IMAGE */}
          <div className="overflow-hidden rounded-xl">
            <img
              src={article.image}
              alt={article.title}
              className="h-[160px] w-full object-cover"
            />
          </div>

          {/* LABEL */}
          <p className="mt-4 text-[11px] uppercase tracking-[0.2em] text-zinc-500">
            Article {String(index + 1).padStart(2, "0")}
          </p>

          {/* TITLE */}
          <h3 className="mt-2 text-lg font-semibold text-white">
            {article.title}
          </h3>

          {/* TEXT */}
          <p className="mt-2 text-sm text-zinc-400">
            {article.content[0]}
          </p>

          {/* BUTTON */}
          <Link to={`/articles/${article.name}`}>
            <Button className="mt-4">Read More</Button>
          </Link>
        </article>
      ))}
    </div>
  );
};

export default ArticleList;