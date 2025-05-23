import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import LoadingSpinner from "../components/LoadingSpinner";
import { Tooltip } from "react-tooltip"; // ✅ Correct import
import "react-tooltip/dist/react-tooltip.css"; // ✅ Import the tooltip CSS

const AllGroups = () => {
  const [groups, setGroups] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchGroups = async () => {
      try {
        const res = await fetch("http://localhost:5000/groups");
        const data = await res.json();
        setGroups(data);
      } catch (error) {
        console.error("Failed to fetch groups:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchGroups();
  }, []);

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <div className="max-w-6xl mx-auto p-5">
      <h2 className="text-3xl font-bold mb-6">All Hobby Groups</h2>

      {/* ✅ Tooltip Component */}
      <Tooltip id="group-tooltip" place="top" className="z-50" />

      {groups.length === 0 ? (
        <p className="text-center text-gray-500">No groups found.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {groups.map((group) => (
            <div key={group._id} className="border p-4 rounded-lg shadow-md">
              <img
                src={group.image}
                alt={group.groupName}
                className="h-40 w-full object-cover rounded"
                data-tooltip-id="group-tooltip"
                data-tooltip-content="Group Image"
              />
              <h3
                className="text-xl font-semibold mt-3"
                data-tooltip-id="group-tooltip"
                data-tooltip-content={`Click to explore ${group.groupName}`}
              >
                {group.groupName}
              </h3>
              <p
                className="text-sm text-gray-600"
                data-tooltip-id="group-tooltip"
                data-tooltip-content={`Category: ${group.category}`}
              >
                Category: {group.category}
              </p>
              <p
                className="text-sm mt-1"
                data-tooltip-id="group-tooltip"
                data-tooltip-content="Short group description"
              >
                {group.description?.slice(0, 60)}...
              </p>

              <Link
                to={`/group/${group._id}`}
                data-tooltip-id="group-tooltip"
                data-tooltip-content="See full group details"
              >
                <button className="mt-4 btn btn-outline btn-primary w-full">
                  See More
                </button>
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AllGroups;
