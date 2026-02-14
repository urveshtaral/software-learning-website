import { Link } from "react-router-dom";
import { getImagePrefix } from "@/utils/util";

const NotFound = () => {
  return (
    <section className="bg-white pt-8 pb-20">
      <div className="container mx-auto">
        <div className="-mx-4 flex flex-wrap items-center">

          <div className="w-full px-4 md:w-5/12 lg:w-6/12">
            <div className="relative mx-auto aspect-[129/138] max-w-[357px] text-center">
              <img
                src={`${getImagePrefix()}images/404.svg`}
                alt="404"
                className="mx-auto max-w-full"
              />
            </div>
          </div>

          <div className="w-full px-4 md:w-7/12 lg:w-6/12 xl:w-5/12">
            <div>

              {/* SVG BLOCK — keep exactly same */}
              <div className="mb-8">
                {/* your full SVG stays unchanged */}
                {/* (no Next.js dependency here — safe) */}
              </div>

              <h3 className="mb-5 text-2xl font-semibold text-dark dark:text-white">
                We Can&#39;t Seem to Find The Page You&#39;re Looking For.
              </h3>

              <p className="mb-8 text-base text-body-color dark:text-dark-6">
                Oops! The page you are looking for does not exist.
                It might have been moved or deleted.
              </p>

              <Link
                to="/"
                className="rounded-md px-7 py-3 text-base font-medium text-white bg-primary hover:bg-blue-700 transition"
              >
                Go To Home
              </Link>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default NotFound;
