import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import Button from "../../components/Button";
import ArticleList from "../../components/ArticleList";
import { getArticles, getCachedArticles } from "../../services/ArticleService";

const ArticleListPage = () => {
  const [articles, setArticles] = useState(() => getCachedArticles());
  const [status, setStatus] = useState("Loading latest articles...");

  useEffect(() => {
    const loadArticles = async () => {
      try {
        setArticles(await getArticles());
        setStatus("");
      } catch (error) {
        setStatus(error.message);
      }
    };

    loadArticles();
  }, []);

  return (
    <div className="flex w-full flex-col gap-6">
      <section className="rounded-[2rem] border border-white/10 bg-[#081018]/90 px-6 py-8 shadow-xl sm:px-8">
        <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.28em] text-zinc-500">
          Articles
        </p>

        <h1 className="max-w-xl text-3xl font-bold leading-tight text-white sm:text-4xl">
          Featured articles in a simple card grid
        </h1>

        <p className="mt-4 max-w-lg text-sm leading-7 text-zinc-400 sm:text-base">
          A clean wireframe section for article thumbnails, titles, short
          descriptions, and one clear action per card.
        </p>

        <div className="mt-6">
          <Link to="/">
            <Button>Back Home</Button>
          </Link>
        </div>
      </section>

      <section className="rounded-[2rem] border border-white/10 bg-[#081018]/90 px-6 py-8 shadow-xl sm:px-8">
        <div className="mb-6">
          <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-zinc-500">
            Featured Articles
          </p>
          <h2 className="mt-2 text-2xl font-semibold text-white">
            Article card grid
          </h2>
        </div>

        {status && (
          <p className="mb-5 rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-zinc-400">
            {status}
          </p>
        )}

        <ArticleList articles={articles} />
      </section>
    </div>
  );
};

export default ArticleListPage;
