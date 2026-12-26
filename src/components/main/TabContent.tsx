import {Outlet} from "react-router";

const TabContent = () => {
  return (
    <div className="w-full flex-1">
      <Outlet />
    </div>
  );
};

export default TabContent;
