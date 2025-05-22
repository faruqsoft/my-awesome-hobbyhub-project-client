import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "react-responsive-carousel/lib/styles/carousel.min.css";
import { Carousel } from 'react-responsive-carousel';

const Home = () => {
  const [groups, setGroups] = useState([]);

  useEffect(() => {
    // Fetch 6 latest groups
    const fetchGroups = async () => {
      const res = await fetch("http://localhost:5000/groups");
      const data = await res.json();
      setGroups(data.slice(0, 6));
    };
    fetchGroups();
  }, []);

  return (
    <div>
      {/* Banner / Slider */}
      <Carousel autoPlay infiniteLoop showThumbs={false}>
        <div>
          <img src="https://i.ibb.co/Y4Sc0NKm/man-2604149-1280.jpg" alt="Hiking Group" />
          <p className="legend">Join your local hiking crew today!</p>
        </div>
        <div>
          <img src="https://i.ibb.co/Y4kt2hZc/virtual-reality-8733430-1280.jpg" alt="Book Club" />
          <p className="legend">Connect through books and ideas</p>
        </div>
        <div>
          <img src="https://i.ibb.co/N2D3BHZ9/drop-1004250-1280.jpg" alt="Painting" />
          <p className="legend">Explore creativity with local artists</p>
        </div>
      </Carousel>

      {/* Featured Groups */}
      <div className="max-w-6xl mx-auto p-4">
        <h2 className="text-2xl font-bold my-6 text-center">Featured Groups</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {groups.map(group => (
            <div key={group._id} className="card bg-base-100 shadow-xl">
              <figure><img src={group.image} alt={group.groupName} className="h-48 w-full object-cover" /></figure>
              <div className="card-body">
                <h3 className="text-xl font-bold">{group.groupName}</h3>
                <p>{group.category}</p>
                <Link to={`/group/${group._id}`} className="btn btn-sm btn-primary mt-2">See More</Link>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Static Section 1: About HobbyHub */}
      <div className="bg-base-200 py-12 px-4 text-center">
        <h2 className="text-3xl font-bold mb-4">What is HobbyHub?</h2>
        <p className="max-w-2xl mx-auto text-lg">
          HobbyHub is a community-driven platform where individuals can discover, create, and join hobby-based groups in their local area.
          Whether you're into photography, reading, hiking, or painting – there’s a place for everyone.
        </p>
      </div>

      {/* Static Section 2: Why Join? */}
      <div className="py-12 px-4 text-center">
        <h2 className="text-3xl font-bold mb-4">Why Join HobbyHub?</h2>
        <div className="flex flex-wrap justify-center gap-6 max-w-4xl mx-auto">
          <div className="p-6 bg-base-100 shadow-md rounded-xl w-72">
            <h3 className="font-semibold text-lg mb-2">Find Your People</h3>
            <p>Meet like-minded individuals who share your passions.</p>
          </div>
          <div className="p-6 bg-base-100 shadow-md rounded-xl w-72">
            <h3 className="font-semibold text-lg mb-2">Start Your Own Group</h3>
            <p>Create and lead a group that brings people together.</p>
          </div>
          <div className="p-6 bg-base-100 shadow-md rounded-xl w-72">
            <h3 className="font-semibold text-lg mb-2">Connect Offline</h3>
            <p>Plan meetups, activities, and grow real-world friendships.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
