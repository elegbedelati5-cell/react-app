import useFetch from "../hooks/useFetch";
import ErrorWidget from "../components/global/ErrorWidget";
import AppLoader from "../components/global/AppLoader";
import { Link } from "react-router-dom";

const BlogPage = () => {
  const { data, error, loading } = useFetch(
    "https://jsonplaceholder.typicode.com/posts"
  );

  return (
    <div className="bg-black text-white flex flex-col gap-10 max-w-[1000px] mx-auto py-20 overflow-y-hidden">
      <div className="flex justify-between">
        <h1 className="font-bold text-5xl text-white">News For You</h1>
        <Link to="/add-blog" className="text-red-600 underline font-semibold text-xl ">
          Add New Post
        </Link>
      </div>
      <div className="flex flex-col gap-10">
        {data ? (
          data.slice(0, 5).map((item, i) => (
            <div className="border-2 border-gray-300 p-5 rounded-lg">
              <h1 className="text-2xl">{item.title}</h1>
              <div>{item.body}</div>
            </div>
          ))
        ) : error ? (
          <ErrorWidget error={error} />
        ) : loading ? (
          <AppLoader />
        ) : null}
      </div>
    </div>
  );
};

export default BlogPage;
