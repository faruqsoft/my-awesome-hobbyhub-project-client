import React from 'react';
import { Fade, Zoom } from "react-awesome-reveal";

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
   
      <Fade direction="down" triggerOnce>
         <h2 className="text-3xl font-bold mb-6 text-center text-gray-800">What Our Members Say</h2>
      <p className="text-center text-gray-600 mb-8">Hear from real HobbyHub users about their experiences connecting through hobbies</p>
      </Fade>
      
      <Zoom cascade damping={0.1} triggerOnce>
        <div className="grid md:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-6">
          {feedbacks.map((feedback, idx) => (
            <div key={idx} className="bg-white shadow-md rounded-lg p-6 text-center hover:shadow-lg transition">
              <img
                src={feedback.image}
                alt={feedback.name}
                className="w-16 h-16 rounded-full mx-auto mb-4"
              />
              <h3 className="text-xl font-semibold mb-1">{feedback.name}</h3>
              <p className="text-gray-600 mb-2">{`Rating: ${feedback.rating} stars`}</p>
              <p className="text-gray-700">{feedback.feedback}</p>
            </div>
          ))}
        </div>
      
      </Zoom>
    </div>
  );
};

export default CustomerFed;
