import { Outlet } from "react-router-dom";
import Header from "./header";

function PrivateLayout() {
  return (
    <div>
      <Header />
      <div className="p-5">
        <Outlet />
      </div>
    </div>
  );
}

export default PrivateLayout;
