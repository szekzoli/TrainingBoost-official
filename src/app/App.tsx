import { lazy, Suspense } from 'react';
import { BrowserRouter, Navigate, Routes, Route, useLocation } from 'react-router-dom';
import { Toaster } from 'sonner';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import MorningBoost from './pages/MorningBoost';
import PersonalTraining from './pages/PersonalTraining';
import TrainingPlan from './pages/TrainingPlan';
import { isLive } from './data/page-meta';
// import OnlinePrograms from './pages/OnlinePrograms';
import OutdoorTraining from './pages/OutdoorTraining';
import Contact from './pages/Contact';
import Privacy from './pages/Privacy';
import NotFound from './pages/NotFound';

// A tartalmi aloldalak külön csomagban töltődnek, hogy a főoldal gyors maradjon.
const HetiBoost = lazy(() => import('./pages/HetiBoost'));
const CoreBoost = lazy(() => import('./pages/CoreBoost'));
const MaiMeglepetes = lazy(() => import('./pages/MaiMeglepetes'));
const OtthoniEdzesek = lazy(() => import('./pages/OtthoniEdzesek'));

// Az edzésnapló (/app) külön csomagba kerül, hogy a nyilvános oldalt ne nehezítse.
const AppShell = lazy(() => import('./components/app/AppShell'));
const AppHome = lazy(() => import('./pages/AppHome'));
const AppWeek = lazy(() => import('./pages/AppWeek'));
const AppDay = lazy(() => import('./pages/AppDay'));
const AppExercise = lazy(() => import('./pages/AppExercise'));
const AppPrint = lazy(() => import('./pages/AppPrint'));
const AppSettings = lazy(() => import('./pages/AppSettings'));
const AppHelp = lazy(() => import('./pages/AppHelp'));
const AppCalendar = lazy(() => import('./pages/AppCalendar'));
const AppProgress = lazy(() => import('./pages/AppProgress'));
const AppProgram = lazy(() => import('./pages/AppProgram'));
const AppSummary = lazy(() => import('./pages/AppSummary'));
// Morning Boost tagok saját bérlete (a tracker adataiból)
const PassPage = lazy(() => import('./pages/PassPage'));

// Amíg egy aloldal csomagja töltődik: üres hely, hogy a lábléc ne ugorjon fel
function PageFallback() {
  return <div className="min-h-[60vh]" aria-hidden="true" />;
}

// A Black Doorban kint lévő plakát QR-kódja a /personal-training#edzesterv címre mutat: ez a cím mindig
// az edzésterv oldalára vigyen (a # utáni részt csak a böngésző látja, ezért itt kell átirányítani).
function PersonalTrainingRoute() {
  const { hash } = useLocation();
  if (hash === '#edzesterv') return <Navigate to="/edzesterv" replace />;
  return <Layout><PersonalTraining /></Layout>;
}

export default function App() {
  return (
    <BrowserRouter>
      <Toaster position="top-right" />
      <Routes>
        <Route path="/" element={<Layout><HomePage /></Layout>} />
        <Route path="/morning-boost" element={<Layout><MorningBoost /></Layout>} />
        <Route path="/personal-training" element={<PersonalTrainingRoute />} />
        <Route path="/edzesterv" element={<Layout><TrainingPlan /></Layout>} />
        {/* <Route path="/online-programs" element={<Layout><OnlinePrograms /></Layout>} /> */}
        <Route path="/outdoor-training" element={<Layout><OutdoorTraining /></Layout>} />
        {isLive('/heti-boost') && <Route path="/heti-boost" element={<Layout><Suspense fallback={<PageFallback />}><HetiBoost /></Suspense></Layout>} />}
        {isLive('/core-boost') && <Route path="/core-boost" element={<Layout><Suspense fallback={<PageFallback />}><CoreBoost /></Suspense></Layout>} />}
        {isLive('/mai-meglepetes') && <Route path="/mai-meglepetes" element={<Layout><Suspense fallback={<PageFallback />}><MaiMeglepetes /></Suspense></Layout>} />}
        {isLive('/otthoni-edzesek') && <Route path="/otthoni-edzesek" element={<Layout><Suspense fallback={<PageFallback />}><OtthoniEdzesek /></Suspense></Layout>} />}
        <Route path="/contact" element={<Layout><Contact /></Layout>} />
        <Route path="/adatkezeles" element={<Layout><Privacy /></Layout>} />
        <Route
          path="/app"
          element={<Suspense fallback={null}><AppShell /></Suspense>}
        >
          <Route index element={<Suspense fallback={null}><AppHome /></Suspense>} />
          {/* belépő link: a kódot a SessionProvider veszi át és az URL-t /app-ra cseréli */}
          <Route path="t/:code" element={<Suspense fallback={null}><AppHome /></Suspense>} />
          <Route path="w/:week" element={<Suspense fallback={null}><AppWeek /></Suspense>} />
          <Route path="d/:week/:day" element={<Suspense fallback={null}><AppDay /></Suspense>} />
          <Route path="e/:week/:day/:dayExerciseId" element={<Suspense fallback={null}><AppExercise /></Suspense>} />
          <Route path="print/:week" element={<Suspense fallback={null}><AppPrint /></Suspense>} />
          <Route path="settings" element={<Suspense fallback={null}><AppSettings /></Suspense>} />
          <Route path="sugo" element={<Suspense fallback={null}><AppHelp /></Suspense>} />
          <Route path="osszesito" element={<Suspense fallback={null}><AppSummary /></Suspense>} />
          <Route path="program" element={<Suspense fallback={null}><AppProgram /></Suspense>} />
          <Route path="naptar" element={<Suspense fallback={null}><AppCalendar /></Suspense>} />
          <Route path="haladas" element={<Suspense fallback={null}><AppProgress /></Suspense>} />
          <Route path="haladas/:exerciseId" element={<Suspense fallback={null}><AppProgress /></Suspense>} />
        </Route>
        <Route path="/berlet/:token" element={<Suspense fallback={null}><PassPage /></Suspense>} />
        <Route path="*" element={<Layout><NotFound /></Layout>} />
      </Routes>
    </BrowserRouter>
  );
}