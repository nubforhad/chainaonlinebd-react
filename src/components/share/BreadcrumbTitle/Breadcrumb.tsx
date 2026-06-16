import  { ReactNode } from "react";
import { Link, useLocation } from "react-router-dom";
import "./Breadcrumb.css";

const Breadcrumb = () => {
  const location = useLocation();
  const pathSegments = location.pathname.split("/").filter(Boolean);
  let breadcrumbs: ReactNode[] = [];
  let currentPath = "";

  const generateBreadcrumb = (segment:string, index:number) => {
    currentPath += `/${segment}`;
    const path = currentPath;
    const isLast = index === pathSegments.length - 1;

    const label = segment.replace(/-/g, " "); // dining-tables → dining tables

    const breadcrumb = (
      <div className="crumb" key={segment}>
        {isLast ? <span>{label}</span> : <Link to={path}>{label}</Link>}
      </div>
    );
    breadcrumbs.push(breadcrumb);
  };

  pathSegments.forEach(generateBreadcrumb);
  return <div className="breadcrumbs">{breadcrumbs}</div>;
};

export default Breadcrumb;