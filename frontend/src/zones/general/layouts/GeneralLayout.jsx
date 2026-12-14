
import { Outlet } from "react-router-dom";
import GeneralNavbar from "./GeneralNavbar";
import GeneralFooter from "./GeneralFooter";

export default function GeneralLayout() {
  return (
    <>
      <GeneralNavbar />
      <main>
        <Outlet />
      </main>
      <GeneralFooter />
    </>
  );
}
