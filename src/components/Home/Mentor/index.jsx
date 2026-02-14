import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

import { MentorData } from "@/app/api/data";
import { getImagePrefix } from "@/utils/util";

const Mentor = () => {
  const settings = {
    dots: false,
    infinite: true,
    slidesToShow: 3,
    slidesToScroll: 1,
    arrows: false,
    autoplay: true,
    cssEase: "linear",
    responsive: [
      { breakpoint: 1200, settings: { slidesToShow: 3 } },
      { breakpoint: 1000, settings: { slidesToShow: 2 } },
      { breakpoint: 530, settings: { slidesToShow: 1 } },
    ],
  };

  return (
    <section className="bg-deepSlate py-16 lg:py-24" id="mentor">
      <div className="container mx-auto lg:max-w-screen-xl md:max-w-screen-md px-4 relative">

        <h2 className="text-midnight_text text-5xl font-semibold">
          Meet with our <br /> mentor.
        </h2>

        <Slider {...settings}>
          {MentorData.map((item, i) => (
            <div key={i}>
              <div className="m-3 py-14 md:my-10 text-center">

                <div className="relative">
                  <img
                    src={`${getImagePrefix()}${item.imgSrc}`}
                    alt={item.name}
                    className="inline-block m-auto"
                  />

                  <div className="absolute right-[84px] bottom-[102px] bg-white rounded-full p-4">
                    <img
                      src={`${getImagePrefix()}images/mentor/linkedin.svg`}
                      alt="linkedin"
                      width={25}
                      height={24}
                    />
                  </div>
                </div>

                <div className="-mt-10">
                  <h3 className="text-2xl font-semibold text-lightblack">
                    {item.name}
                  </h3>
                  <h4 className="text-lg font-normal text-lightblack pt-2 opacity-50">
                    {item.profession}
                  </h4>
                </div>

              </div>
            </div>
          ))}
        </Slider>

      </div>
    </section>
  );
};

export default Mentor;
