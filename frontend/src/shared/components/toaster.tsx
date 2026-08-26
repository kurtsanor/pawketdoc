import type { ToastPosition } from "react-hot-toast";
import ExclamationIcon from "./exclamation-icon";

/**
 * Default options for the toaster notifications, including style and icon.
 */
export const TOASTER_DEFAULT_OPTIONS = {
  position: "top-right" as ToastPosition,
  style: {
    fontSize: "14px",
    minWidth: "300px",
    boxShadow: "none",
    border: "1px solid #eaeaea",
    borderRadius: "0px",
  },
  icon: <ExclamationIcon />,
};
