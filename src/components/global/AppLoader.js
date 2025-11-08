import { ClipLoader } from "react-spinners";

const AppLoader = () => {
  return (
    <ClipLoader
      color='#ff0000'
      size={150}
      aria-label="Loading Spinner"
      data-testid="loader"
    />
  );
};

export default AppLoader;
