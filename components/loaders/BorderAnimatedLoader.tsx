import ClassicLoader from "@/components/loader";

const BorderAnimatedLoader = () => {
  return (
    <div className="content">
      <div className="flex justify-center items-center  py-10 min-h-[calc(100vh-200px)]">
        <ClassicLoader />
      </div>
    </div>
  );
};

export default BorderAnimatedLoader;
