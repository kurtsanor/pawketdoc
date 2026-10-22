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
  isCollapsed: boolean;
  isIconOnly?: boolean;
}

/**
 * A navigation button component that renders a link with an icon and text.
 * @param param0 the props for the NavButton component, including the link object, isActive boolean, and isCollapsed boolean.
 * @returns the rendered NavButton component.
 */
export const NavButton = ({
  link,
  isActive,
  isCollapsed,
  isIconOnly = false,
}: NavButtonProps) => {
  return (
    <li key={link.name}>
      <Link
        to={link.path}
        aria-label={isIconOnly ? link.name : undefined}
        title={isIconOnly ? link.name : undefined}
        className={`group flex h-10 items-center rounded-md p-2 transition-colors hover:bg-neutral-100 ${
          isActive ? "bg-neutral-100" : ""
        } ${isIconOnly ? "justify-center" : ""}`}
      >
        <link.icon
          size={20}
          className={`shrink-0 transition-all duration-200 ${
            isCollapsed || isIconOnly ? "mr-0" : "mr-2"
          } ${
            isActive ? "text-accent fill-accent" : "text-neutral-500 fill-none"
          }`}
        />

        <span
          className={`overflow-hidden whitespace-nowrap font-medium transition-all duration-200 ${
            isCollapsed || isIconOnly
              ? "max-w-0 opacity-0"
              : "max-w-50 opacity-100"
          } ${isActive ? "text-accent" : "text-neutral-500"}`}
        >
          {link.name}
        </span>
      </Link>
    </li>
  );
};
