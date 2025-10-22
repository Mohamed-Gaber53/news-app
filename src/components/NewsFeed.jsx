import React from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import LoadingArticle from "./LoadingArticle";
import NewsCards from "./NewsCards";

function NewsFeed(props) {
  const { articles, loading, numOfArticles, news } = props;
  return (
    <Box>
      {loading && (
        <div
          style={{
            justifyContent: "center",
            alignItems: "center",
            display: "flex",
            flexWrap: "wrap",
            gap: "15px",
            margin: "20px 0 ",
          }}
        >
          {[...Array(numOfArticles)].map((_, index) => (
            <LoadingArticle key={index} />
          ))}
        </div>
      )}

      {!loading && articles.length === 0 && (
        <Typography
          align="center"
          variant="h6"
          color="textSecondary"
          marginTop={4}
        >
          No articles found.
        </Typography>
      )}

      {!loading && articles.length > 0 && (
        <>
          <p
            style={{
              padding: "15px 0",
              margin: "20px 0 0",
              textAlign: "left",
              fontSize: "1.5rem",
              color: "rgb(68 63 63)",
            }}
          >
            Total articles: {articles.length}
          </p>
          <div
            style={{
              justifyContent: "center",
              alignItems: "center",
              display: "flex",
              flexWrap: "wrap",
              gap: "15px",
              margin: "20px 0 ",
            }}
          >
            <NewsCards news={news} />
          </div>
        </>
      )}
    </Box>
  );
}
export default NewsFeed;
