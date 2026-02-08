import { lazy, Suspense } from "react"; // untuk code splitting
import { BrowserRouter, Route, Routes } from "react-router-dom"; // untuk routing
import Spinner from "../components/Spinner"; // loading

// lazy() biar code ga di-load semua, baru di-load pas butuh
const Home = lazy(() => import("../pages/Home"));
const Stats = lazy(() => import("../pages/Stats"));
const Comparison = lazy(() => import("../pages/Comparison"));

export default function AppRouter(){
    return ( 
        <BrowserRouter>
        {/* penampung loading state  */}
            <Suspense fallback={<Spinner/>}> 
                <Routes>
                    <Route path="/" element={<Home/>}/>
                    <Route path="/stats/:name" element={<Stats/>}/>
                    <Route path="/compare" element={<Comparison/>}/>
                </Routes>
            </Suspense>
        </BrowserRouter>
    )
}