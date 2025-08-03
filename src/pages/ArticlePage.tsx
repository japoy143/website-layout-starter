import React from "react";

//how to import json file
import ArticlesData from "../data.json";
import { useParams } from "react-router-dom";
export default function ArticlePage() {
  const params = useParams();
  const article = ArticlesData.find((data) => data.id === params.id);
  console.log(params);
  return (
    <div>
      <p>{article?.id}</p>
      <p>{article?.title}</p>
    </div>
  );
}
