"use client";
import { useSearchParams, useRouter } from "next/navigation";
import React, {
  createContext,
  useContext,
  useState,
  ReactNode,
  Suspense,
  useEffect,
  useRef,
} from "react";
import { signOut } from "next-auth/react";
import ClassicLoader from "../loader";
import { TooltipProvider } from "../ui/tooltip";

type UsecaseKey =
  | "credential_exposure"
  | "spoofed_domains"
  | "infrastructure"
  | "userType"
  | "company_logo_url";

type DataObject = {
  [key in UsecaseKey]: any; // You can replace 'any' with a more specific type if known
};

type DashboardContextType = {
  sessionId: string | null;
  data: DataObject;
  updateData: (
    usecase: UsecaseKey,
    newData: any,
    userType: string | null,
    company_logo_url: string | null
  ) => void;
};

const defaultData: DataObject = {
  credential_exposure: null,
  spoofed_domains: null,
  infrastructure: null,
  userType: null,
  company_logo_url: "",
};

const DashboardContext = createContext<DashboardContextType>({
  sessionId: null,
  data: defaultData,
  updateData: () => { },
});

export const useDashboard = () => useContext(DashboardContext);

type DashboardProviderProps = {
  children: ReactNode;
};

const DashboardProvider: React.FC<DashboardProviderProps> = ({ children }) => {
  const [data, setData] = useState<DataObject>(defaultData);
  const searchParams = useSearchParams();
  const router = useRouter();
  const sessionExpiryHandledRef = useRef(false);
  const sessionId = searchParams.get("sessionId") || "";
  const inputType = searchParams.get("inputType") || "";
  const searchQuery = searchParams.get("searchQuery") || "";
  const useCases = searchParams.get("useCases") || "";

  const handleSessionExpired = async () => {
    if (sessionExpiryHandledRef.current) return;
    sessionExpiryHandledRef.current = true;
    await signOut({ redirect: false });
    router.replace("/login?error=SessionExpired");
  };

  const updateData = (
    usecase: UsecaseKey,
    newData: any,
    userType: string | null,
    company_logo_url: string | null
  ) => {
    setData((prevData) => ({
      ...prevData,
      [usecase]: {
        ...prevData[usecase],
        ...newData,
      },
      userType: userType,
      company_logo_url: company_logo_url,
    }));
  };

  const getDashboardData = async (usecaseId: string) => {
    try {
      const response = await fetch(`/api/fetchDashboard`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          sessionId: sessionId,
          useCase: usecaseId,
        }),
      });
      const data = await response.json();
      if (
        response.status === 401 &&
        (data?.code === "TOKEN_EXPIRED" || data?.error === "SessionExpired")
      ) {
        await handleSessionExpired();
        return null;
      }
      if (response.ok) {
        return data;
      } else {
        throw new Error(
          data?.error ||
          "Failed to fetch dashboard data for usecase: " + usecaseId
        );
      }
    } catch (error) {
      console.error(
        error,
        "Error fetching dashboard data for usecase: ",
        usecaseId
      );
      return null;
    }
  };

  const getCredentialExposureData = async () => {
    const data = await getDashboardData("credential_exposure");
    if (data) {
      updateData("credential_exposure", data?.data, data?.userType, data?.company_logo_url);
    }
  };
  const getSpoofedDomainsData = async () => {
    const data = await getDashboardData("spoofed_domains");
    if (data) {
      updateData("spoofed_domains", data?.data, data?.userType, data?.company_logo_url);
    }
  };
  const getInfrastructureData = async () => {
    const data = await getDashboardData("infrastructure");
    if (data) {
      updateData("infrastructure", data?.data, data?.userType, data?.company_logo_url);
    }
  };

  useEffect(() => {
    if (useCases.includes("credential_exposure")) {
      getCredentialExposureData();
    }
    if (useCases.includes("spoofed_domains")) {
      getSpoofedDomainsData();
    }
    if (useCases.includes("infrastructure")) {
      getInfrastructureData();
    }
  }, [useCases, sessionId]);

  return (
    <DashboardContext.Provider value={{ sessionId, data, updateData }}>
      <TooltipProvider delayDuration={0}>{children}</TooltipProvider>
    </DashboardContext.Provider>
  );
};

const Page = ({ children }: { children: React.ReactNode }) => {
  return (
    <Suspense
      fallback={
        <div className="flex justify-center items-center  py-10 min-h-[calc(100vh-200px)]">
          <ClassicLoader />
        </div>
      }
    >
      <DashboardProvider children={children} />
    </Suspense>
  );
};

export default Page;
