import toast from "react-hot-toast";
import { IoClose, IoGlobeOutline } from "react-icons/io5";

interface Options {
  description?: string;
  type: "success" | "error" | "promise" | "multiline" | "custom";
  style?: React.CSSProperties;
  icon?: React.ReactNode;
  iconTheme?: {
    primary: string;
    secondary: string;
  };
  promiseResult?: {
    loading?: string;
    success?: string;
    error?: string;
  };
  promiseIcon?: React.ReactNode;
  duration?: number;
  position?:
    | "top-right"
    | "top-center"
    | "top-left"
    | "bottom-right"
    | "bottom-center"
    | "bottom-left";
  action?: () => void;
  jsx?: React.ReactNode;
}

export const showToast = (title: string, options: Options) => {
  const {
    description = "Toast Description!",
    type,
    style = {
      borderRadius: "10px",
      background: "#333",
      color: "#fff",
      fontSize: "16px",
      fontWeight: "600",
      textAlign: "center",
      padding: "15px 20px",
      margin: "0",
    },
    icon = <IoGlobeOutline className="text-2xl text-blue-500" />,
    iconTheme = { primary: "#fff", secondary: "#333" },
    duration = 10000,
    position = "bottom-center",
    action = async () => await Promise.resolve(),
    promiseResult = {
      loading: "Saving...",
      success: "Settings saved!",
      error: "Could not save.",
    },
    promiseIcon = <IoGlobeOutline className="text-2xl text-blue-500" />,
    jsx = <></>,
  } = options;
  if (type === "success") {
    toast.success(title, {
      style: {
        ...style,
        border: "1px solid green",
        background: "rgba(18, 38, 27, 0.6)",
        backdropFilter: "blur(10px)",
        color: "white",
      },
      icon: <>{icon}</>,
      duration: duration,
      position: position,
    });
  } else if (type === "error") {
    toast.error(title, {
      style: {
        ...style,
        border: "1px solid rgb(235, 35, 62)",
        background: "rgba(38, 18, 18, 0.6)",
        backdropFilter: "blur(10px)",
        color: "white",
      },
      icon: <>{icon}</>,
      duration: duration,
      position: position,
    });
  } else if (type === "promise") {
    toast.promise(
      async () =>
        new Promise((resolve, reject) => {
          setTimeout(() => {
            resolve(true);
          }, 2000);
        }),
      {
        loading: promiseResult.loading ? promiseResult.loading : "Loading...",
        success: promiseResult.success ? promiseResult.success : "Success!",
        error: promiseResult.error ? promiseResult.error : "Error!",
      },
      {
        style: {
          ...style,
          border: "1px solid rgb(99, 147, 242)",
          background: "rgba(28, 28, 28, 0.6)",
          backdropFilter: "blur(10px)",
          color: "white",
        },
        duration: duration,
        position: position,
      }
    );
  } else if (type === "multiline") {
    toast(title, {
      //   icon: icon,
      style: {
        ...style,
        border: "1px solid rgb(99, 147, 242)",
        background: "rgba(28, 28, 28, 0.6)",
        backdropFilter: "blur(10px)",
        color: "white",
      },
      duration: 6000,
      position: position,
    });
  } else if (type === "custom") {
    toast(
      (t) => (
        <>
          {jsx}
          <button
            className="text-red-700 ml-4 hover:text-red-500 text-2xl"
            onClick={() => toast.dismiss(t.id)}
          >
            <IoClose />
          </button>
        </>
      ),
      {
        icon: <>{icon}</>,
        style: {
          ...style,
          border: "1px solid rgb(99, 147, 242)",
          background: "rgba(28, 28, 28, 0.6)",
          backdropFilter: "blur(10px)",
          color: "white",
        },
        duration: duration,
        position: position,
        iconTheme: iconTheme,
      }
    );
  }
};
