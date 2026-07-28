import { useEffect, useRef } from "react";
import { Outlet, useLocation } from "react-router-dom";
import BottomNav from "./BottomNav";

export default function Layout() {
  const { pathname } = useLocation();
  const scrollRef = useRef(null);

  useEffect(() => {
    scrollRef.current?.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="max-w-md mx-auto h-dvh bg-white dark:bg-gray-950 shadow-lg relative flex flex-col overflow-hidden">
      <div ref={scrollRef} className="flex-1 overflow-y-auto overflow-x-hidden min-h-0">
        <div className="animate-fade-in">
          <Outlet />
        </div>
      </div>
      <BottomNav />
    </div>
  );
}
