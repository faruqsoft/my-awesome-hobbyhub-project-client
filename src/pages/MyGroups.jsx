import { useEffect, useState, useContext } from "react";
import { AuthContext } from "../context/AuthProvider";
import toast from "react-hot-toast";
import { Link } from "react-router-dom";

const MyGroups = () => {
  const { user } = useContext(AuthContext);
  const [groups, setGroups] = useState([]);
  const [loading, setLoading] = useState(true);

 const fetchGroups = async () => {
  try {
    const res = await fetch(`http://localhost:5000/myGroups?email=${user.email}`);
    const data = await res.json();

    // ✅ Ensure it's an array before setting state
    setGroups(Array.isArray(data) ? data : []);
  } catch (err) {
    toast.error("Failed to load groups.");
  } finally {
    setLoading(false);
  }
};


  useEffect(() => {
    if (user?.email) {
      fetchGroups();
    }
  }, [user]);

  const handleDelete = async (id) => {
    const confirm = window.confirm("Are you sure you want to delete this group?");
    if (!confirm) return;

    try {
      const res = await fetch(`http://localhost:5000/groups/${id}`, { method: "DELETE" });
      const data = await res.json();
      if (data.deletedCount > 0) {
        toast.success("Group deleted successfully!");
        fetchGroups(); // Refresh list
      } else {
        toast.error("Failed to delete group.");
      }
    } catch (err) {
      toast.error("Error deleting group.");
    }
  };

  if (loading) return <p className="text-center">Loading...</p>;

  return (
    <div className="p-5">
      <h2 className="text-2xl font-bold mb-4">My Created Groups</h2>
      <div className="overflow-x-auto">
        <table className="table w-full">
          <thead>
            <tr>
              <th>#</th>
              <th>Group Name</th>
              <th>Category</th>
              <th>Max Members</th>
              <th>Start Date</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {groups.map((group, idx) => (
              <tr key={group._id}>
                <td>{idx + 1}</td>
                <td>{group.groupName}</td>
                <td>{group.category}</td>
                <td>{group.maxMembers}</td>
                <td>{group.startDate}</td>
                <td className="space-x-2">
                  <Link to={`/updateGroup/${group._id}`} className="btn btn-sm btn-warning">Update</Link>
                  <button onClick={() => handleDelete(group._id)} className="btn btn-sm btn-error">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {groups.length === 0 && <p className="text-center mt-4">No groups found.</p>}
      </div>
    </div>
  );
};

export default MyGroups;
