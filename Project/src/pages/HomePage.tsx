import { lazy, Suspense } from "react";
import { Hero } from "../components/Hero/Hero";
import { Loader } from "../components/Loader/Loader";

const LazyTop10 = lazy(() => import("../components/Top10/Top10"))
export const HomePage = () => {
  return (
    <>
      <Hero isOnMainPage />
      <Suspense fallback={<Loader />}>
        <LazyTop10 />
      </Suspense>
    </>
  )
};
