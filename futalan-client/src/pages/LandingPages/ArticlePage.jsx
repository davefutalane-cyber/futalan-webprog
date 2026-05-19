import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import Button from "../../components/Button";
import { getArticles, getCachedArticles } from "../../services/ArticleService";

const formatSlug = (slug) =>
  slug
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");

function ArticlePage() {
  const { name } = useParams();
  const [articles, setArticles] = useState(() => getCachedArticles());
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    const loadArticles = async () => {
      try {
        setArticles(await getArticles());
        setErrorMessage("");
      } catch (error) {
        setErrorMessage(error.message);
      } finally {
        setIsLoading(false);
      }
    };

    loadArticles();
  }, []);

  const article = useMemo(
    () => articles.find((articleItem) => articleItem.name === name),
    [articles, name]
  );

  if (!article && isLoading) {
    return (
      <div className="flex w-full flex-col gap-6">
        <section className="rounded-[2rem] border border-white/10 bg-[#081018]/90 px-6 py-8 shadow-xl sm:px-8">
          <h1 className="text-3xl font-bold text-white">Loading article...</h1>
          <p className="mt-3 text-sm text-zinc-400">
            Fetching the latest article records from MongoDB.
          </p>
        </section>
      </div>
    );
  }

  if (!article) {
    return (
      <div className="flex w-full flex-col gap-6">
        <section className="rounded-[2rem] border border-white/10 bg-[#081018]/90 px-6 py-8 shadow-xl sm:px-8">
          <div className="max-w-3xl">
            <h1 className="text-3xl font-bold text-white">
              Article not found
            </h1>
            <div className="mt-6">
              <Link to="/articles">
                <Button>Back to Articles</Button>
              </Link>
            </div>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="flex w-full flex-col gap-6">
      {errorMessage && (
        <section className="rounded-2xl border border-white/10 bg-[#081018]/90 px-5 py-4 text-sm text-zinc-400">
          {errorMessage}
        </section>
      )}

      <section className="rounded-[2rem] border border-white/10 bg-[#081018]/90 px-6 py-8 shadow-xl sm:px-8">
        <div className="max-w-3xl">
          <div className="mb-4">
            <Link to="/articles">
              <Button>Back to Articles</Button>
            </Link>
          </div>

          <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.28em] text-zinc-500">
            Article
          </p>

          <h1 className="text-3xl font-bold leading-tight text-white sm:text-4xl">
            {article.title}
          </h1>

          <p className="mt-2 text-sm text-zinc-500">
            {formatSlug(article.name)}
          </p>
        </div>
      </section>

      <section className="rounded-[2rem] border border-white/10 bg-[#081018]/90 px-6 py-8 shadow-xl sm:px-8">
        <div className="mx-auto max-w-3xl">
          <div className="mx-auto mb-8 overflow-hidden rounded-[1.25rem] border border-zinc-700 bg-zinc-800">
            <img
              src={article.image}
              alt={article.title}
              className="h-[320px] w-full object-cover sm:h-[420px]"
            />
          </div>

          <div className="space-y-4 text-zinc-300">
            {article.content.map((paragraph, index) => (
              <p key={index} className="text-base leading-8 whitespace-pre-wrap">
                {paragraph}
              </p>
            ))}
          </div>

          <div className="mt-8 border-t border-white/10 pt-6">
            <Link to="/articles">
              <Button>Back to Articles</Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export default ArticlePage;
