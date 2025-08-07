import React, { useState } from "react";
import Contact from "../components/contact";
import hero_image from "../assets/imgs/Hero_image.png";
import ArticleCard from "../components/home/ArticleCard";
import article_data from "../data.json";

//images
import image1 from "../assets/imgs/image1.png";
import image2 from "../assets/imgs/image2.jpg";
import image3 from "../assets/imgs/image3.jpg";
import image4 from "../assets/imgs/image4.png";
import image5 from "../assets/imgs/image5.png";
import image6 from "../assets/imgs/image6.png";

export default function Homepage() {
  const [hero_section_index, setHeroSectionIndex] = useState<number>(0);

  const images = [image1, image2, image3, image4, image5, image6];

  return (
    <div>
      <section className="block md:grid md:grid-cols-4 xl:grid-cols-5  p-6 lg:py-10  lg:px-40 space-y-10 md:space-y-0 md:gap-6 xl:gap-20">
        {/* hero image */}
        <div className="aspect-[4/3]  overflow-hidden rounded-md flex items-center justify-end md:col-span-2 xl:col-span-2">
          <img src={hero_image} className="h-full w-full object-cover" />
        </div>
        {/* headline */}
        <div className=" flex flex-col justify-center md:col-span-2 xl:col-span-2 space-y-4">
          <h1 className=" text-3xl md:text-2xl xl:text-5xl font-bold text-[var(--primary-color)]">
            Be a Bukas Palad Supporter
          </h1>
          <p className=" text-justify">
            While no single person can fix all the world’s problems, each of us
            holds the power to help. Let’s come together and make Bukas Palad a
            living expression of Filipino compassion—by every Filipino, for
            every Filipino.
          </p>
          <button className=" border-2 border-solid p-2  font-semibold text-[var(--primary-color)] cursor-pointer rounded-md md:text-lg xl:text-xl border-[var(--primary-color)]">
            Join The Bukas Palad Community
          </button>
        </div>
      </section>

      {/* carousel */}
      <div className=" flex  justify-center w-full space-x-1 space-y-8">
        {Array.from({ length: 5 }).map((__, index) => (
          <div
            key={index}
            className={` size-2 rounded-full ${
              index === hero_section_index
                ? "bg-[var(--primary-color)]"
                : "bg-gray-300"
            }`}
          ></div>
        ))}
      </div>
      {/* cards */}
      <section className=" block md:grid md:grid-cols-2  lg:grid-cols-3 px-10 space-y-10">
        {article_data.map((data, index) => (
          <ArticleCard
            key={index}
            title={data.title}
            subtitle={data.subtitle}
            date={data.date}
            content={data.content}
            imgSrc={images[index]}
          />
        ))}
      </section>

      {/* end spacer */}
      <div className="p-6"></div>
    </div>
  );
}
