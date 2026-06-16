import { Outlet } from "react-router-dom";
import Container from "../ui/Container";
import BreadcrumbTitle from "../share/BreadcrumbTitle/BreadcrumbTitle";
import SetingSidebar from "../ui/SetingSidebar/SetingSidebar";

const Settings = () => {
  return (
    <div>
      <Container>
        <BreadcrumbTitle />
      </Container>
      <div className="flex">
        <SetingSidebar />
        <div className="flex-1 overflow-y-auto px-2 mx-2 md:mx-4">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default Settings;
