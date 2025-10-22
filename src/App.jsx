import { useCallback, useEffect, useState } from "react";
import Container from "@mui/material/Container";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";

import NewsHeader from "./components/NewsHeader";
import NewsFeed from "./components/NewsFeed";
import "./App.css";
import { useMemo } from "react";

function App() {
  const [articles, setArticles] = useState([]);
  const [totalArticles, setTotalArticles] = useState(0);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("general");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(1);

  const numOfArticlesPerPage = 6;
  const cache = {};

  let getNews = useCallback(
    async (searchTerm = "", selectedCategory = "general", signal) => {
      const cacheKey = `${searchTerm}_${selectedCategory}`;
      const now = Date.now();
      const apiKey = import.meta.env.VITE_NEWS_API_KEY;
      let baseUrl = `https://newsapi.org/v2/top-headlines?country=us&category=${selectedCategory}&apiKey=${apiKey}`;

      let url = searchTerm ? `${baseUrl}&q=${searchTerm}` : baseUrl;
      setLoading(true);
      setError("");

      try {
        let res = await fetch(url, { signal });
        if (!res.ok) {
          const errData = await res.json();
          throw new Error(errData.message || "No articles found.");
        }
        if (
          cache[cacheKey] &&
          now - cache[cacheKey].timeStamp < 10 * 60 * 1000
        ) {
          setArticles(cache[cacheKey].data);
          return;
        }
        const data = await res.json();
        const allArticles = Array.isArray(data.articles) ? data.articles : [];
        cache[cacheKey] = { data: allArticles, timestamp: now };

        setArticles(allArticles);

        setTotalArticles(data.articles.length);
      } catch (error) {
        if (error.name === "AbortError") return;
        setArticles([]);
        setTotalArticles(0);
        setError(error.message);
      } finally {
        setLoading(false);
      }
    },
    []
  );

  const totalPages = useMemo(
    () => Math.ceil(totalArticles / numOfArticlesPerPage),
    [totalArticles]
  );

  const currentArticles = useMemo(() => {
    const startIndex = (page - 1) * numOfArticlesPerPage;
    const endIndex = startIndex + numOfArticlesPerPage;
    return articles.slice(startIndex, endIndex);
  }, [articles, page]);

  useEffect(() => {
    let controller = new AbortController();
    let signal = controller.signal;
    getNews(query, category, signal);

    return () => signal.abort;
  }, [query, category, getNews]);

  // Functions

  let handleQuery = useCallback((newQuery) => {
    setQuery(newQuery);
    setPage(1);
  }, []);

  let handleCategory = useCallback((newCategory) => {
    setCategory(newCategory);
    setPage(1);
  }, []);

  function handlePrev() {
    if (page > 1) setPage((p) => p - 1);
  }
  function handleNext() {
    if (page < totalPages) setPage((p) => p + 1);
  }

  return (
    <div style={{ width: "100%" }}>
      <Container maxWidth="lg" style={{ width: "100%", height: "100%" }}>
        <NewsHeader
          category={category}
          handleCategory={handleCategory}
          handleQuery={handleQuery}
        />
        {error && (
          <Typography
            style={{ marginTop: "20px" }}
            color="error"
            align="center"
          >
            {error}
          </Typography>
        )}
        {!error && (
          <div style={{ padding: " 0 15px " }}>
            <NewsFeed
              loading={loading}
              numOfArticles={numOfArticlesPerPage}
              articles={articles}
              news={currentArticles}
              style={{ marginTop: "100px" }}
            />
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <Button
                onClick={handlePrev}
                disabled={page === 1 || articles.length == 0}
              >
                Previous
              </Button>
              <Typography
                sx={{ alignSelf: "center" }}
                style={{ display: articles.length == 0 ? "none" : "" }}
              >
                Page {page} {error} of {totalPages}
              </Typography>
              <Button
                onClick={handleNext}
                disabled={page === totalPages || articles.length == 0}
              >
                Next
              </Button>
            </div>
          </div>
        )}
      </Container>
    </div>
  );
}

export default App;
