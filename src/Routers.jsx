import { lazy, Suspense } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import ErrorBoundary from './Utils/ErrorBoundary';
import LoadingScreen from './Components/LoadingScreen';

const MainLayout = lazy(() => import('./Layout/MainLayout'));
const Home = lazy(() => import('./Pages/Home'));
const ScrollTop = lazy(() => import('./Components/ScrollTop'));

const Routers = () => {
    return (
        <ErrorBoundary>
            <Suspense fallback={<LoadingScreen />}>
                <ScrollTop />
                <Routes>
                    <Route path="/" element={<MainLayout />}>
                        <Route index element={<Home />} />
                        <Route path="about" element={<Home initialSection="about" />} />
                        <Route path="contact" element={<Home initialSection="contact" />} />
                        <Route path="*" element={<Navigate to="/" replace />} />
                    </Route>
                </Routes>
            </Suspense>
        </ErrorBoundary>
    );
};

export default Routers;
