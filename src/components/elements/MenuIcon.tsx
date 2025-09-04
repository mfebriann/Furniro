import { Link } from "react-router";

interface MenuIconProps {
  path: string;
  title: string;
  children: React.ReactNode;
}

const MenuIcon: React.FC<MenuIconProps> = ({ children, path, title }) => {
  return (
    <li>
      <Link to={path} title={title} className="hover:opacity-60">
        {children}
      </Link>
    </li>
  );
};

export default MenuIcon;
