import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const AllGroups = () => {
  const [groups, setGroups] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://localhost:5000/groups")
      .then((res) => res.json())
      .then((data) => {
        setGroups(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  if (loading) {
    return <div className="text-center py-20">Loading groups...</div>;
  }

  return (
    <div className="max-w-6xl mx-auto p-5">
      <h2 className="text-3xl font-bold mb-6">All Hobby Groups</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {groups.map((group) => (
          <div key={group._id} className="border p-4 rounded-lg shadow-md">
            <img src={group.image} alt={group.groupName} className="h-40 w-full object-cover rounded" />
            <h3 className="text-xl font-semibold mt-3">{group.groupName}</h3>
            <p className="text-sm text-gray-600">Category: {group.category}</p>
            <p className="text-sm mt-1">{group.description?.slice(0, 60)}...</p>
            <Link to={`/group/${group._id}`}>
              <button className="mt-4 btn btn-outline btn-primary w-full">See More</button>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AllGroups;
