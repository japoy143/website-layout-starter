import React from "react";
import { Link } from "react-router-dom";

type ArticleCardType = {
  title: string;
  subtitle: string;
  date: string;
  content: string;
  imgSrc: string;
};

export default function ArticleCard({
  title,
  subtitle,
  date,
  content,
  imgSrc,
}: ArticleCardType) {
  return (
    <article className=" space-y-2 px-8">
      {/* title */}
      <h2 className=" text-2xl font-semibold text-[var(--primary-color)]">
        {title}
      </h2>
      {/* divider */}
      <div className=" border-[var(--green-accent)] border-1"></div>
      <div className=" w-full h-[200px]">
        <img src={imgSrc} className=" w-full h-full object-cover" />
      </div>

      {/*subtitle*/}
      <h3 className=" font-semibold text-[var(--primary-color)]">{subtitle}</h3>

      {/* date */}
      <h4 className=" text-black/60">{date}</h4>

      {/* content */}
      <div className=" text-justify text-sm text-black/50">
        <p>{content}</p>
      </div>

      <div className=" w-full flex justify-end text-[var(--primary-color)] cursor-pointer hover:text-[var(--primary-color)]/80">
        <Link to={""}>read more</Link>
      </div>
    </article>
  );
}
