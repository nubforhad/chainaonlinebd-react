import Breadcrumb from "./Breadcrumb";
interface BreadcrumbTitleProps {
  title: string;
}

const BreadcrumbTitle = () => {
  return (
    <div>
      <h4 className=" text-[20px] lg:text-[22px]  text-base font-[600] font-poppins ">
        {/* {title} */}
      </h4>
      <Breadcrumb />
    </div>
  );
};

export default BreadcrumbTitle;
