import Link from "next/link";
export const metadata = {
  title: "Users",
  description:
    "Lorem ipsum dolor sit amet consectetur adipisicing elit. Pariatur, accusantium",
};

const UsersPage = async () => {
  "use cache";
  const data = await fetch(`https://jsonplaceholder.typicode.com/users`);
  const users = await data.json();
  // console.log(users);
  return (
    <div>
      <h1 className="text-2xl text-center my-4">
        Total users here : {users.length}
      </h1>
      <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
        {users.map((user) => (
          <div
            key={user?.id}
            className="card bg-primary text-primary-content w-96"
          >
            <div className="card-body">
              <h2 className="card-title">{user?.name}</h2>
              <p>{user?.phone}</p>
              <div className="card-actions justify-end">
                <Link href={`/users/${user?.id}`}>
                  <button className="btn">See Details</button>
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default UsersPage;
