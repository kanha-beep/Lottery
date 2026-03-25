import { useEffect, useState } from "react";
import {
  BrowserRouter,
  Route,
  Routes,
  useLocation,
  useNavigate,
} from "react-router-dom";
import { authApi, lotteryApi } from "../api";
import AuthPage from "./pages/AuthPage.jsx";
import HomePage from "./pages/HomePage.jsx";
import UserPage from "./pages/UserPage.jsx";

function AppRoutes() {
  const navigate = useNavigate();
  const location = useLocation();
  const [authMode, setAuthMode] = useState("login");
  const [authForm, setAuthForm] = useState({
    name: "",
    email: "",
    password: "",
  });
  const [authState, setAuthState] = useState({
    loading: false,
    status: "",
    message: "",
  });
  const [authUser, setAuthUser] = useState(null);
  const [overview, setOverview] = useState({
    activeDraw: null,
    history: [],
    issuedNumbersPool: [],
    currentIssuedLuckyNumber: "",
    currentIssuedEndsAt: null,
    nextIssuedStartsAt: null,
    isPreparingNextLuckyNumber: false,
    hasNumbersForCurrentReveal: false,
    hasNumbersForNextReveal: false,
    registeredUsers: [],
    totalRegisteredUsers: 0,
  });
  const [issuedLottery, setIssuedLottery] = useState(null);
  const [verifyState, setVerifyState] = useState({
    loading: false,
    status: "",
    message: "",
    offers: [],
  });
  const [pageMessage, setPageMessage] = useState("");
  const [userProfile, setUserProfile] = useState(null);

  const loadOverview = async () => {
    const { data } = await lotteryApi.overview();
    setOverview({
      activeDraw: data.activeDraw,
      history: data.history || [],
      issuedNumbersPool: data.issuedNumbersPool || [],
      currentIssuedLuckyNumber: data.currentIssuedLuckyNumber || "",
      currentIssuedEndsAt: data.currentIssuedEndsAt || null,
      nextIssuedStartsAt: data.nextIssuedStartsAt || null,
      isPreparingNextLuckyNumber: data.isPreparingNextLuckyNumber || false,
      hasNumbersForCurrentReveal: data.hasNumbersForCurrentReveal || false,
      hasNumbersForNextReveal: data.hasNumbersForNextReveal || false,
      registeredUsers: data.registeredUsers || [],
      totalRegisteredUsers: data.totalRegisteredUsers || 0,
    });
  };

  const loadCurrentUser = async () => {
    try {
      const { data } = await authApi.me();
      setAuthUser({ user: data.user });
      return data.user;
    } catch {
      setAuthUser(null);
      return null;
    }
  };

  const loadUserProfile = async () => {
    try {
      const { data } = await lotteryApi.getUserProfile();
      setUserProfile(data.user);
      return data.user;
    } catch {
      setUserProfile(null);
      return null;
    }
  };

  const issuePersonalNumber = async () => {
    const { data } = await lotteryApi.issueUserNumber();
    setIssuedLottery(data.issuedLottery);
    setVerifyState({
      loading: false,
      status: "",
      message: "",
      offers: [],
    });
    setPageMessage(data.message);
    await loadOverview();
  };

  const loadIssuedLottery = async () => {
    const { data } = await lotteryApi.getUserNumber();
    setIssuedLottery(data.issuedLottery);
    return data.issuedLottery;
  };

  useEffect(() => {
    const bootstrap = async () => {
      try {
        await loadOverview();
        const user = await loadCurrentUser();
        if (user) {
          await loadIssuedLottery();
          await loadUserProfile();
        } else {
          setIssuedLottery(null);
          setUserProfile(null);
        }
      } catch {
        setPageMessage("Start the backend to load the live lottery experience.");
      }
    };

    bootstrap();
  }, [location.pathname]);

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      loadOverview().catch(() => {});
    }, 1000);

    return () => window.clearInterval(intervalId);
  }, []);

  const handleAuthChange = (event) => {
    const { name, value } = event.target;
    setAuthForm((current) => ({ ...current, [name]: value }));
  };

  const handleAuthSubmit = async (event) => {
    event.preventDefault();
    setAuthState({ loading: true, status: "", message: "" });

    try {
      const requestBody =
        authMode === "register"
          ? authForm
          : { email: authForm.email, password: authForm.password };

      const { data } =
        authMode === "register"
          ? await authApi.register(requestBody)
          : await authApi.login(requestBody);

      setAuthUser({ user: data.user });
      setAuthState({
        loading: false,
        status: "success",
        message: data.message,
      });
      await loadOverview();
      await loadIssuedLottery();
      const profile = await loadUserProfile();
      if (profile) {
        setAuthUser({ user: profile });
      }
      navigate("/", { replace: true });
    } catch (error) {
      setAuthState({
        loading: false,
        status: "error",
        message: error?.response?.data?.message || error.message,
      });
    }
  };

  const handleLogout = async () => {
    try {
      await authApi.logout();
    } catch {
      setPageMessage("Logout request failed, but the local session view was cleared.");
    }

    setAuthUser(null);
    setIssuedLottery(null);
    setUserProfile(null);
    setVerifyState({
      loading: false,
      status: "",
      message: "",
      offers: [],
    });
    navigate("/auth", { replace: true });
  };

  const handleGenerateMainNumber = async () => {
    if (!authUser?.user) {
      setPageMessage("Authentication is required to issue a new lucky number.");
      navigate("/auth", { replace: true });
      return;
    }

    try {
      await issuePersonalNumber();
      await loadUserProfile();
    } catch (error) {
      setPageMessage(error?.response?.data?.message || "Unable to issue a fresh lottery number right now.");

      if (error?.response?.data?.issuedLottery) {
        const savedLottery = error.response.data.issuedLottery;
        setIssuedLottery(savedLottery);
      }
      await loadOverview();
    }
  };

  const handleVerifyToken = async () => {
    if (!authUser?.user) {
      setVerifyState({
        loading: false,
        status: "error",
        message: "Login is required before unique-ID verification.",
        offers: [],
      });
      navigate("/auth", { replace: true });
      return;
    }

    setVerifyState({
      loading: true,
      status: "",
      message: "",
      offers: [],
    });

    try {
      const { data } = await lotteryApi.verifyUserToken();
      setVerifyState({
        loading: false,
        status: data.status,
        message: data.message,
        offers: data.offers || [],
      });
      setIssuedLottery(data.issuedLottery);
      await loadOverview();
      const profile = await loadUserProfile();
      if (profile) {
        setAuthUser({ user: profile });
      }
    } catch (error) {
      if (error?.response?.data?.issuedLottery) {
        setIssuedLottery(error.response.data.issuedLottery);
      }
      await loadUserProfile();
      setVerifyState({
        loading: false,
        status: "error",
        message: error?.response?.data?.message || "Verification failed.",
        offers: [],
      });
    }
  };

  return (
    <Routes>
      <Route
        path="/auth"
        element={
          <AuthPage
            authMode={authMode}
            authForm={authForm}
            authState={authState}
            onModeChange={setAuthMode}
            onFormChange={handleAuthChange}
            onSubmit={handleAuthSubmit}
          />
        }
      />
      <Route
        path="/"
        element={
          <HomePage
            authUser={authUser}
            issuedLottery={issuedLottery}
            verifyState={verifyState}
            pageMessage={pageMessage}
            overview={overview}
            onGoToAuth={() => navigate("/auth")}
            onGoToUserPage={() => navigate("/user")}
            onLogout={handleLogout}
            onVerifyToken={handleVerifyToken}
            onGenerateMainNumber={handleGenerateMainNumber}
          />
        }
      />
      <Route
        path="/user"
        element={
          <UserPage
            authUser={authUser}
            userProfile={userProfile}
            onGoHome={() => navigate("/")}
            onLogout={handleLogout}
            onGoToAuth={() => navigate("/auth")}
          />
        }
      />
    </Routes>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}
