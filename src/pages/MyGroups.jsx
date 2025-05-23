import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../context/AuthProvider";
import toast from "react-hot-toast";
import { Link } from "react-router-dom";
import LoadingSpinner from "../components/LoadingSpinner";

const MyGroups = () => {
  const { user, loading } = useContext(AuthContext);
  const [groups, setGroups] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (user?.email) {
      fetch(`http://localhost:5000/myGroups?email=${user.email}`)
        .then((res) => res.json())
        .then((data) => {
          console.log("Fetched groups:", data);
          setGroups(data);
          setIsLoading(false);
        })
        .catch((err) => {
          console.error("Failed to fetch groups:", err);
          setIsLoading(false);
        });
    }
  }, [user]);

  if (loading || isLoading) {
    return <LoadingSpinner />;
  }
 console.log("Logged-in user email:", user?.email);
  console.log("Fetched groups:", groups);
 


const handleDelete = async (id) => {
  const confirm = window.confirm("Are you sure you want to delete this group?");
  if (!confirm) return;

  try {
    const res = await fetch(`http://localhost:5000/groups/${id}`, {
      method: "DELETE",
    });

    const data = await res.json();

    if (res.ok && data.success) {
      // ✅ Remove group from UI
      setGroups((prev) => prev.filter((group) => group._id !== id));
      toast.success("Group deleted successfully");
    } else {
      toast.error(data.message || "Failed to delete group");
    }
  } catch (error) {
    console.error("❌ Delete error:", error);
    toast.error("Server error during delete");
  }
};


  if (loading) {
    return <div className="text-center mt-10">Loading your groups...</div>;
  }

  return (
    <div className="max-w-6xl mx-auto p-5">
      <h2 className="text-2xl font-bold mb-4">My Created Groups</h2>
      {groups.length === 0 ? (
        <p>You haven’t created any groups yet.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="table table-zebra w-full">
            <thead>
              <tr>
                <th>#</th>
                <th>Group Name</th>
                <th>Category</th>
                <th>Start Date</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {groups.map((group, index) => (
                <tr key={group._id}>
                  <td>{index + 1}</td>
                  <td>{group.groupName}</td>
                  <td>{group.category}</td>
                  <td>{group.startDate}</td>
                  <td>
                    <Link to={`/updateGroup/${group._id}`} className="btn btn-sm btn-warning mr-2">
                      Update
                    </Link>
                  <button
                    className="btn btn-sm btn-error"
                    onClick={() => handleDelete(group._id)}
                  >
                    Delete
                  </button>

                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default MyGroups;
