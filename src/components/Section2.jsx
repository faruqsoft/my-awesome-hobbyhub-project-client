import React from 'react';

const Section2 = () => {
    return (
        <div>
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

export default Section2;