import React from "react";

const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white py-8 mt-24">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {/* Column 1 */}
        <div>
          <h3 className="text-lg font-semibold mb-4">HobbyHub</h3>
          <ul>
            <li className="mb-2">
              <a href="#" className="hover:underline">About Us</a>
            </li>
            <li className="mb-2">
              <a href="#" className="hover:underline">Our Mission</a>
            </li>
            <li className="mb-2">
              <a href="#" className="hover:underline">Community Guidelines</a>
            </li>
            <li>
              <a href="#" className="hover:underline">Contact</a>
            </li>
          </ul>
        </div>

        {/* Column 2 */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Explore</h3>
          <ul>
            <li className="mb-2">
              <a href="/groups" className="hover:underline">All Groups</a>
            </li>
            <li className="mb-2">
              <a href="/create" className="hover:underline">Create a Group</a>
            </li>
            <li className="mb-2">
              <a href="/myGroups" className="hover:underline">My Groups</a>
            </li>
            <li>
              <a href="/faq" className="hover:underline">FAQs</a>
            </li>
          </ul>
        </div>

        {/* Column 3 */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Support</h3>
          <ul>
            <li className="mb-2">
              <a href="#" className="hover:underline">Help Center</a>
            </li>
            <li className="mb-2">
              <a href="#" className="hover:underline">Safety Tips</a>
            </li>
            <li className="mb-2">
              <a href="#" className="hover:underline">Terms of Use</a>
            </li>
            <li>
              <a href="#" className="hover:underline">Privacy Policy</a>
            </li>
          </ul>
        </div>

        {/* Column 4 */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Follow Us</h3>
          <ul>
            <li className="mb-2">
              <a href="https://www.facebook.com/omar.faruq.399" target="_blank" rel="noopener noreferrer" className="hover:underline">
                Facebook
              </a>
            </li>
            <li className="mb-2">
              <a href="https://www.youtube.com/@omarfaruq1905" target="_blank" rel="noopener noreferrer" className="hover:underline">
                YouTube
              </a>
            </li>
            <li className="mb-2">
              <a href="https://www.linkedin.com/in/omar-faruq-5a771a267/" target="_blank" rel="noopener noreferrer" className="hover:underline">
                LinkedIn
              </a>
            </li>
            <li>
              <a href="https://www.instagram.com/omar.sau/" target="_blank" rel="noopener noreferrer" className="hover:underline">
                Instagram
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="text-center mt-8 text-sm text-gray-400">
        © 2025 HobbyHub by Bokul Developer. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
