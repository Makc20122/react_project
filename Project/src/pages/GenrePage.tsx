import { Suspense } from "react";
import { Loader } from "../components/Loader/Loader";
import Genre from "../components/Genre/Genre";

export const GenrePage = () => {
    return (
        <>
            <Suspense fallback={<Loader />}>
                <Genre />
            </Suspense>
        </>
    )
};
