import AppLoader from "../components/global/AppLoader";
import ErrorWidget from "../components/global/ErrorWidget";
import useFetch from "../hooks/useFetch";

const UsersPage = () => {
    const { data, error, loading } = useFetch(
    "https://jsonplaceholder.typicode.com/users"
  );


  return (
    <div className="bg-black text-white flex flex-col gap-10 max-w-[1000px] mx-auto py-20 overflow-y-hidden">
      <h1 className="font-bold text-5xl text-white">Available Users</h1>

      <div className="flex flex-col gap-10">
         {data ? (
          data.slice(0, 5).map((item, i) => (
            <div className="border-2 border-gray-300 p-5 rounded-lg">
              <h1 className="text-2xl">Name: {item.name}</h1>
              <div>Username: {item.username}</div>
              <div>Email: {item.email}</div>
              <div>Address: {item.address.street}</div>
               <div className="font-bold">City: {item.address.city}</div>
                <div>Phone Numbers: {item.phone}</div>
            </div>
          ))
        ): error ? (
          <ErrorWidget error={error} />
        ) : loading ? (
          <AppLoader />
        ) : null}
         
      </div>
    </div>
  );
};

export default UsersPage;
