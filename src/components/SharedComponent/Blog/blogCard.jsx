import { format } from "date-fns";
import { getImagePrefix } from "@/utils/util";

const BlogCard = ({ blog }) => {
  const { title, coverImage, excerpt, date, slug } = blog;

  return (
    <a
      href={`/blog/${slug}`}
      className="group mb-10 flex items-center gap-9"
    >
      <div className="overflow-hidden rounded-lg">
        <img
          src={`${getImagePrefix()}${coverImage}`}
          alt={title}
          width={300}
          height={250}
          className="group-hover:scale-110 duration-300"
        />
      </div>

      <div>
        <span className="text-base text-dark_grey mb-1">
          {format(new Date(date), "MMM dd yyyy")}
        </span>

        <h5 className="text-xl font-medium mb-9 group-hover:text-primary">
          {title}
        </h5>

        <p className="text-primary text-lg font-medium">
          Read More
        </p>
      </div>
    </a>
  );
};

export default BlogCard;
