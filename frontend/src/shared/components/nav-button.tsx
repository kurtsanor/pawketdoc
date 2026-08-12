import type { IconProps } from "@tabler/icons-react";
import { Link } from "react-router-dom";

interface NavButtonProps {
  link: {
    name: string;
    path: string;
    icon: React.ForwardRefExoticComponent<
      IconProps & React.RefAttributes<SVGSVGElement>
    >;
  };
  isActive: boolean;
}

export const NavButton = ({ link, isActive }: NavButtonProps) => {
  return (
    <li key={link.name}>
      <Link
        to={link.path}
        className={`group mb-1 flex items-center rounded-md p-2 transition-colors hover:bg-neutral-100 ${isActive ? "bg-neutral-100" : ""}`}
      >
        <link.icon
          size={20}
          className={`mr-2 transition-colors text-accent fill-accent ${isActive ? "text-accent fill-accent" : "text-neutral-500 fill-none"}`}
        />
        <span
          className={`font-medium ${isActive ? "text-accent" : "text-neutral-500"} transition-colors`}
        >
          {link.name}
        </span>
      </Link>
    </li>
  );
};
