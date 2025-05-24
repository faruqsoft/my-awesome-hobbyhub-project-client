import { useEffect, useState, useContext } from "react";
import { useParams } from "react-router-dom";
import { AuthContext } from "../context/AuthProvider";
import toast from "react-hot-toast";
import LoadingSpinner from './../components/LoadingSpinner';

const GroupDetails = () => {
  const { id } = useParams();
  const [group, setGroup] = useState(null);
  const { user } = useContext(AuthContext);

  useEffect(() => {
    fetch(`http://localhost:5000/groups/${id}`)
      .then((res) => res.json())
      .then(setGroup);
  }, [id]);

  const handleJoinGroup = () => {
    if (!user) {
      toast.error("You must be logged in to join a group.");
      return;
    }
    // Later you can POST to `/joinedGroups`
    toast.success("You have joined the group!");
  };

  if (!group) return <LoadingSpinner />;

  return (
    <div className="max-w-4xl mx-auto p-5">
      <img src={group.image} alt={group.groupName} className="w-full h-64 object-cover rounded" />
      <h2 className="text-3xl font-bold mt-4">{group.groupName}</h2>
      <p className="text-lg text-gray-600">Category: {group.category}</p>
      <p className="mt-2">{group.description}</p>
      <div className="mt-4">
        <p><strong>Location:</strong> {group.meetingLocation}</p>
        <p><strong>Max Members:</strong> {group.maxMembers}</p>
        <p><strong>Start Date:</strong> {group.startDate}</p>
        <p><strong>Organizer:</strong> {group.userName} ({group.userEmail})</p>
      </div>
      <button onClick={handleJoinGroup} className="btn btn-success mt-6">Join Group</button>
    </div>
  );
};

export default GroupDetails;
