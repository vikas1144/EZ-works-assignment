import React from "react";

const Footer = () => {
  return (
    <footer className="bg-gradient-to-b from-gray-900 to-gray-950 text-white py-12 mt-16">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="font-bold text-xl mb-4 bg-gradient-to-r from-blue-400 to-indigo-400 text-transparent bg-clip-text">EZ Works</h3>
            <p className="text-gray-400">Building the future of human-AI collaboration.</p>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Company</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a className="hover:text-white transition-colors">About</a></li>
              <li><a className="hover:text-white transition-colors">Careers</a></li>
              <li><a className="hover:text-white transition-colors">Contact</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Resources</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a className="hover:text-white transition-colors">Blog</a></li>
              <li><a className="hover:text-white transition-colors">Documentation</a></li>
              <li><a className="hover:text-white transition-colors">Help Center</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Legal</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a className="hover:text-white transition-colors">Privacy</a></li>
              <li><a className="hover:text-white transition-colors">Terms</a></li>
              <li><a className="hover:text-white transition-colors">Cookie Policy</a></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-800 pt-8 mt-8 text-center text-gray-400">
          <p>© {new Date().getFullYear()} EZ Works. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
