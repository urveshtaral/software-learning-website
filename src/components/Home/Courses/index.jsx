import React from "react";
import Slider from "react-slick";
import { Icon } from "@iconify/react";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

import { courseData } from "@/app/api/data";
import { getImagePrefix } from "@/utils/util";

const Courses = () => {
  const settings = {
    dots: false,
    infinite: true,
    slidesToShow: 3,
    slidesToScroll: 2,
    arrows: false,
    autoplay: true,
    speed: 500,
    cssEase: "linear",
    responsive: [
      {
        breakpoint: 1200,
        settings: { slidesToShow: 2, slidesToScroll: 1, dots: false },
      },
      {
        breakpoint: 600,
        settings: { slidesToShow: 1, slidesToScroll: 1, dots: false },
      },
    ],
  };

  const renderStars = (rating) => {
    const full = Math.floor(rating);
    const half = rating % 1 >= 0.5 ? 1 : 0;
    const empty = 5 - full - half;

    return (
      <>
        {[...Array(full)].map((_, i) => (
          <Icon key={"f" + i} icon="tabler:star-filled" className="text-yellow-500 text-xl" />
        ))}

        {half === 1 && (
          <Icon icon="tabler:star-half-filled" className="text-yellow-500 text-xl" />
        )}

        {[...Array(empty)].map((_, i) => (
          <Icon key={"e" + i} icon="tabler:star-filled" className="text-gray-400 text-xl" />
        ))}
      </>
    );
  };

  return (
    <section id="courses" className="py-16 lg:py-24">
      <div className="container mx-auto lg:max-w-screen-xl md:max-w-screen-md px-4">

        <div className="sm:flex justify-between items-center mb-20">
          <h2 className="text-midnight_text text-4xl lg:text-5xl font-semibold mb-5 sm:mb-0">
            Popular courses.
          </h2>

          <a
            href="/"
            className="text-primary text-lg font-medium hover:tracking-widest duration-500"
          >
            Explore courses &gt;
          </a>
        </div>

        <Slider {...settings}>
          {courseData.map((item, i) => (
            <div key={i}>
              <div className="bg-white m-3 mb-12 px-3 pt-3 pb-12 shadow-course-shadow rounded-2xl h-full">

                {/* IMAGE */}
                <div className="relative rounded-3xl">
                  <img
                    src={`${getImagePrefix()}${item.imgSrc}`}
                    alt={item.heading}
                    className="m-auto clipPath"
                  />

                  <div className="absolute right-5 -bottom-2 bg-secondary rounded-full p-6">
                    <h3 className="text-white uppercase text-center text-sm font-medium">
                      best <br /> seller
                    </h3>
                  </div>
                </div>

                {/* CONTENT */}
                <div className="px-3 pt-6">

                  <a href="#" className="text-2xl font-bold text-black max-w-75% inline-block">
                    {item.heading}
                  </a>

                  <h3 className="text-base font-normal pt-6 text-black/75">
                    {item.name}
                  </h3>

                  {/* RATING */}
                  <div className="flex justify-between items-center py-6 border-b">
                    <div className="flex items-center gap-4">
                      <h3 className="text-red-700 text-2xl font-medium">
                        {item.rating}
                      </h3>
                      <div className="flex gap-1">
                        {renderStars(item.rating)}
                      </div>
                    </div>

                    <h3 className="text-3xl font-medium">
                      ${item.price}
                    </h3>
                  </div>

                  {/* META */}
                  <div className="flex justify-between pt-6">

                    <div className="flex gap-4">
                      <Icon icon="solar:notebook-minimalistic-outline" className="text-primary text-xl" />
                      <h3 className="text-base font-medium text-black opacity-75">
                        {item.classes} classes
                      </h3>
                    </div>

                    <div className="flex gap-4">
                      <Icon icon="solar:users-group-rounded-linear" className="text-primary text-xl" />
                      <h3 className="text-base font-medium text-black opacity-75">
                        {item.students} students
                      </h3>
                    </div>

                  </div>

                </div>
              </div>
            </div>
          ))}
        </Slider>

      </div>
    </section>
  );
};

export default Courses;
