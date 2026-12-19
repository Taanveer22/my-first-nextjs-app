const userIdPage = async ({ params }) => {
  const { userId } = await params;
  // console.log(userId);
  const data = await fetch(
    `https://jsonplaceholder.typicode.com/users/${userId}`,
  );
  const user = await data.json();
  // console.log(user);

  return (
    <div className="max-w-7xl mx-auto my-12">
      <div className="hero bg-blue-400 min-h-screen">
        <div className="hero-content text-center">
          <div className="max-w-md">
            <h1 className="text-5xl font-bold">User No. {user.id}</h1>
            <p className="my-3">{user.username}</p>
            <p className="my-3">{user.email}</p>
            <p className="my-3">{user.website}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default userIdPage;
