import * as React from "react";
import Card from "@mui/material/Card";
import CardActions from "@mui/material/CardActions";
import CardContent from "@mui/material/CardContent";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";

function NewsCards({ news }) {
  let articles = news;

  return (
    <>
      {articles.map((article, index) => (
        <Card
          key={index}
          className="card"
          sx={{
            width: 425,
            maxWidth: "90%",
            transition: "all 0.5s ease",
            height: 350,
            overflowY: "auto",
            textAlign: "left",
          }}
        >
          <CardContent>
            <Typography
              gutterBottom
              sx={{ color: "text.secondary", fontSize: 14 }}
            >
              Author: {article.author || "Unknown"}
            </Typography>

            <Typography variant="h6" component="div">
              Title: {article.title}
            </Typography>

            <Typography sx={{ color: "text.secondary", mb: 1.5 }}>
              Source: {article.source?.name || "Unknown Source"}
            </Typography>

            <Typography variant="body2">
              Description: {article.description || "No description available"}
            </Typography>
          </CardContent>

          <CardActions>
            <Button
              size="small"
              href={article.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              Read More
            </Button>
          </CardActions>
        </Card>
      ))}
    </>
  );
}
export default React.memo(NewsCards);
