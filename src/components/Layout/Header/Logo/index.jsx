import { Link } from "react-router-dom";
import { getImagePrefix } from "@/utils/util";

const Logo = () => {
  return (
    <Link to="/">
      <img
        src={`${getImagePrefix()}/images/logo/logo.svg`}
        alt="logo"
        style={{ maxWidth: "200px", height: "auto" }}
      />
    </Link>
  );
};

export default Logo;
