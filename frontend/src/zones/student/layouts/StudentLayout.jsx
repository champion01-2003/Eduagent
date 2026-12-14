import { Outlet, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import StudentSidebar from "./StudentSidebar";
import StudentTopbar from "./StudentTopbar";

export default function StudentLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();
  const isTutorPage =
    location.pathname === "/student/tutor" ||
    location.pathname.startsWith("/student/tutor");

  return (
    <div
      className={`bg-[var(--paper)] text-[var(--text)] ${
        isTutorPage ? "h-screen overflow-hidden flex" : "min-h-screen"
      }`}
    >
      <StudentSidebar
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      {sidebarOpen && (
        <button
          type="button"
          aria-label="Close navigation"
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 z-40 bg-slate-950/50 backdrop-blur-sm lg:hidden"
        />
      )}

      <div
        className={`w-full lg:pl-[270px] ${
          isTutorPage
            ? "h-screen flex flex-col overflow-hidden"
            : "min-h-screen"
        }`}
      >
        <StudentTopbar onMenuClick={() => setSidebarOpen(true)} />

        <main
          className={`mx-auto w-full max-w-[1600px] ${
            isTutorPage
              ? "flex-1 min-h-0 flex flex-col p-3 sm:p-4 lg:p-4 overflow-hidden"
              : "px-4 py-6 sm:px-6 lg:px-8 lg:py-8"
          }`}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22, ease: "easeOut" }}
              className={
                isTutorPage ? "flex-1 min-h-0 flex flex-col h-full" : undefined
              }
            >
              <Outlet />
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}
