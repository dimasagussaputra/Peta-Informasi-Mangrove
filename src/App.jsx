import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { DarkModeProvider } from "./context/DarkMode";
import ErrorBoundary from "./components/ErrorBoundary";
import SplashScreen from "./components/SplashScreen";
import Layout from "./components/Layout";
import Beranda from "./pages/Beranda";
import Informasi from "./pages/Informasi";
import Tentang from "./pages/Tentang";
import PdfViewer from "./pages/PdfViewer";

export default function App() {
  const [splashDone, setSplashDone] = useState(false);

  if (!splashDone) {
    return <SplashScreen onFinish={() => setSplashDone(true)} />;
  }

  return (
    <BrowserRouter>
      <DarkModeProvider>
        <ErrorBoundary>
          <Routes>
            <Route element={<Layout />}>
              <Route path="/" element={<Beranda />} />
              <Route path="/informasi" element={<Informasi />} />
              <Route path="/tentang" element={<Tentang />} />
            </Route>
            <Route path="/pdf/:filename" element={<PdfViewer />} />
          </Routes>
        </ErrorBoundary>
      </DarkModeProvider>
    </BrowserRouter>
  );
}
