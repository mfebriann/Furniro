import { Link } from "react-router";

const LinkMenu: React.FC<{ menu: string; path: string }> = ({ menu, path }) => {
  return (
    <li>
      <Link
        to={path}
        className="font-medium text-white hover:opacity-60 md:text-black"
      >
        {menu}
      </Link>
    </li>
  );
};

export default LinkMenu;
