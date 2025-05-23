import React from 'react';

const feedbacks = [
  {
    name: "Ayesha Rahman",
    image: "https://randomuser.me/api/portraits/women/1.jpg",
    rating: 5,
    feedback: "HobbyHub helped me find a painting group nearby — now I paint with friends every weekend!",
  },
  {
    name: "Tanvir Alam",
    image: "https://randomuser.me/api/portraits/men/2.jpg",
    rating: 4,
    feedback: "Great platform to explore hobbies and meet like-minded people in my city.",
  },
  {
    name: "Sadia Ahmed",
    image: "https://randomuser.me/api/portraits/women/3.jpg",
    rating: 5,
    feedback: "Creating my own book club was so easy — and we’ve grown so fast!",
  },
  {
    name: "Zahin Khan",
    image: "https://randomuser.me/api/portraits/men/4.jpg",
    rating: 5,
    feedback: "HobbyHub’s virtual meet options are a game-changer for busy people like me.",
  },
  {
    name: "Nadia Islam",
    image: "https://randomuser.me/api/portraits/women/5.jpg",
    rating: 5,
    feedback: "Perfect place to try something new without pressure — I joined a hiking group and love it!",
  },
  {
    name: "Hasibul Hasan",
    image: "https://randomuser.me/api/portraits/men/6.jpg",
    rating: 4,
    feedback: "User-friendly and welcoming — highly recommended for anyone with a hobby!",
  },
];

const CustomerFed = () => {
  return (
    <div className="mt-12 p-6 bg-gray-100 rounded-lg">
      <h2 className="text-3xl font-bold mb-6 text-center text-gray-800">What Our Members Say</h2>
      <p className="text-center text-gray-600 mb-8">Hear from real HobbyHub users about their experiences connecting through hobbies</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {feedbacks.map((customer, index) => (
          <div
            key={index}
            className="bg-white rounded-lg shadow-md p-4 flex flex-col items-center text-center hover:shadow-lg transition"
          >
            <img
              src={customer.image}
              alt={customer.name}
              className="w-20 h-20 rounded-full mb-4 object-cover"
            />
            <h3 className="text-lg font-semibold text-gray-800">{customer.name}</h3>
            <div className="text-yellow-400 text-sm mb-2">
              {"★".repeat(customer.rating)}{"☆".repeat(5 - customer.rating)}
            </div>
            <p className="text-gray-600 italic">"{customer.feedback}"</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CustomerFed;
