import { Suspense, useEffect } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { HomePage } from "./pages/HomePage";
import { Header } from "./components/Header/Header";
import { Loader } from "./components/Loader/Loader";
import { lazy } from "react";
import { FilmPage } from "./pages/FilmPage";
import { GenresPage } from "./pages/GenresPage";
import { GenrePage } from "./pages/GenrePage";
import { useDispatch, useSelector } from "react-redux";
import { checkAuth } from "./store/userSlice";
import type { AppDispatch, RootState } from "./store";
import FavoritesPage from "./pages/FavoritesPage";
import SettingsPage from "./pages/SettingsPage";
import AuthModal from "./components/auth/AuthModal";
import { closeAuth } from "./store/modalSlice";

const LazySocials = lazy(() => import("./components/Socials/Socials"))

function App() {
  const { isAuthOpen } = useSelector((state: RootState) => state.modal)
  const dispatch = useDispatch<AppDispatch>()
  useEffect(() => {
    dispatch(checkAuth())
  })
  return (
    <BrowserRouter>
      <Header />
      <Suspense fallback={<Loader />}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/movie/:id" element={<FilmPage />} />
          <Route path="/genres" element={<GenresPage />} />
          <Route path="/genres/:genre" element={<GenrePage />} />
          <Route path="/profile" element={<FavoritesPage />} />
          <Route path="/profile/settings" element={<SettingsPage />} />
        </Routes>
        <LazySocials />
      </Suspense>
      {isAuthOpen && <AuthModal closeAuth={() => { dispatch(closeAuth()) }} />}
    </BrowserRouter>
  );
}

export default App;
