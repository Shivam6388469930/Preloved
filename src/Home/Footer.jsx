// import React from 'react';
// import { FaFacebookF, FaTwitter, FaInstagram } from 'react-icons/fa';

// const Footer = () => {
//   return (
//     <footer className="bg-gray-50 py-16">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
//           {/* Company Info */ }
//           <div className="lg:col-span-2">
//             <div className="flex items-center mb-6">
//               <div className="bg-yellow-400 p-2 rounded-lg mr-3">
//                 <div className="w-6 h-6 bg-orange-500 rounded"></div>
//               </div>
//               <span className="text-2xl font-bold text-gray-900">Pixio</span>
//             </div>
//             <p className="text-gray-600 mb-3">
//               Sustainable fashion for the next generation. Quality pre-loved clothing that doesn't cost the earth.
//             </p>
//           </div>
//           <div className=' flex justify-between'>
//             {/* Quick Links */ }
//             <div>
//               <h4 className="font-semibold text-gray-900 mb-4 text-lg">Quick Links</h4>
//               <div className="space-y-3 text-gray-600 text-sm">
//                 <a href="#" className="block hover:text-gray-900">About Us</a>
//                 <a href="#" className="block hover:text-gray-900">Sustainability</a>
//                 <a href="#" className="block hover:text-gray-900">Blog</a>
//                 <a href="#" className="block hover:text-gray-900">Contact</a>
//                 <a href="#" className="block hover:text-gray-900">FAQs</a>
//               </div>
//             </div>

//             {/* Customer Service */ }
//             <div>
//               <h4 className="font-semibold text-gray-900 mb-4 text-lg">Customer Service</h4>
//               <div className="space-y-3 text-gray-600 text-sm">
//                 <a href="#" className="block hover:text-gray-900">Shipping Policy</a>
//                 <a href="#" className="block hover:text-gray-900">Returns & Exchanges</a>
//                 <a href="#" className="block hover:text-gray-900">Payment Methods</a>
//                 <a href="#" className="block hover:text-gray-900">Size Guide</a>
//                 <a href="#" className="block hover:text-gray-900">Product Care</a>
//               </div>
//             </div>

//             {/* Our Stores */ }
//             <div>
//               <h4 className="font-semibold text-gray-900 mb-4 text-lg">Our Stores</h4>
//               <div className="space-y-3 text-gray-600 text-sm">
//                 <a href="#" className="block hover:text-gray-900">London</a>
//                 <a href="#" className="block hover:text-gray-900">New York</a>
//                 <a href="#" className="block hover:text-gray-900">Los Angeles</a>
//                 <a href="#" className="block hover:text-gray-900">Paris</a>
//                 <a href="#" className="block hover:text-gray-900">Tokyo</a>
//               </div>
//             </div>

//             {/* Contact Info */ }
//             <div>
//               <h4 className="font-semibold text-gray-900 mb-4 text-lg">Contact Info</h4>
//               <div className="space-y-3 text-gray-600 text-sm">
//                 <p>Address: 451 Wall Street, UK, London</p>
//                 <p>Email: hello@pixio.com</p>
//                 <p>Phone: (064) 332-1233</p>
//                 <div className="flex space-x-4 mb-6">
//                   <a href="#" className="text-blue-600 hover:text-blue-800">
//                     <FaFacebookF className="w-5 h-5" />
//                   </a>
//                   <a href="#" className="text-sky-400 hover:text-sky-600">
//                     <FaTwitter className="w-5 h-5" />
//                   </a>
//                   <a href="#" className="text-pink-500 hover:text-pink-700">
//                     <FaInstagram className="w-5 h-5" />
//                   </a>
//                 </div>
//                 <div className="pt-2">
//                   <h5 className="font-medium text-gray-900 mb-2">Payment Methods</h5>
//                   <div className="flex flex-wrap gap-2">
//                     { ['Visa', 'Mastercard', 'PayPal', 'ApplePay'].map((method) => (
//                       <div
//                         key={ method }
//                         className="bg-white px-3 py-1 rounded text-xs font-medium shadow-sm border border-gray-200"
//                       >
//                         { method }
//                       </div>
//                     )) }
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>



//         </div>

//         {/* Bottom Row */ }
//         <div className="border-t border-gray-200 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
//           <p className="text-gray-600 text-sm mb-4 md:mb-0">© 2024 Pixio. All rights reserved.</p>
//           <div className="flex space-x-6 text-sm">
//             <a href="#" className="text-gray-600 hover:text-gray-900">Privacy Policy</a>
//             <a href="#" className="text-gray-600 hover:text-gray-900">Terms of Service</a>
//             <a href="#" className="text-gray-600 hover:text-gray-900">Cookies</a>
//           </div>
//         </div>
//       </div>
//     </footer>
//   );
// };

// export default Footer;

// import React from 'react';
// import { FaFacebookF, FaTwitter, FaInstagram } from 'react-icons/fa';

// const Footer = () => {
//   return (
//     <footer className="bg-gray-50 py-16">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
//           {/* Company Info */ }
//           <div className="lg:col-span-2">
//             <div className="flex items-center mb-6">
//               <div className="bg-yellow-400 p-2 rounded-lg mr-3">
//                 <div className="w-6 h-6 bg-orange-500 rounded"></div>
//               </div>
//               <span className="text-2xl font-bold text-gray-900">Pixio</span>
//             </div>
//             <p className="text-gray-600 mb-3">
//               Sustainable fashion for the next generation. Quality pre-loved clothing that doesn't cost the earth.
//             </p>
//           </div>
//           <div className=' flex justify-between'>
//             {/* Quick Links */ }
//             <div>
//               <h4 className="font-semibold text-gray-900 mb-4 text-lg">Quick Links</h4>
//               <div className="space-y-3 text-gray-600 text-sm">
//                 <a href="#" className="block hover:text-gray-900">About Us</a>
//                 <a href="#" className="block hover:text-gray-900">Sustainability</a>
//                 <a href="#" className="block hover:text-gray-900">Blog</a>
//                 <a href="#" className="block hover:text-gray-900">Contact</a>
//                 <a href="#" className="block hover:text-gray-900">FAQs</a>
//               </div>
//             </div>

//             {/* Customer Service */ }
//             <div>
//               <h4 className="font-semibold text-gray-900 mb-4 text-lg">Customer Service</h4>
//               <div className="space-y-3 text-gray-600 text-sm">
//                 <a href="#" className="block hover:text-gray-900">Shipping Policy</a>
//                 <a href="#" className="block hover:text-gray-900">Returns & Exchanges</a>
//                 <a href="#" className="block hover:text-gray-900">Payment Methods</a>
//                 <a href="#" className="block hover:text-gray-900">Size Guide</a>
//                 <a href="#" className="block hover:text-gray-900">Product Care</a>
//               </div>
//             </div>

//             {/* Our Stores */ }
//             <div>
//               <h4 className="font-semibold text-gray-900 mb-4 text-lg">Our Stores</h4>
//               <div className="space-y-3 text-gray-600 text-sm">
//                 <a href="#" className="block hover:text-gray-900">London</a>
//                 <a href="#" className="block hover:text-gray-900">New York</a>
//                 <a href="#" className="block hover:text-gray-900">Los Angeles</a>
//                 <a href="#" className="block hover:text-gray-900">Paris</a>
//                 <a href="#" className="block hover:text-gray-900">Tokyo</a>
//               </div>
//             </div>

//             {/* Contact Info */ }
//             <div>
//               <h4 className="font-semibold text-gray-900 mb-4 text-lg">Contact Info</h4>
//               <div className="space-y-3 text-gray-600 text-sm">
//                 <p>Address: 451 Wall Street, UK, London</p>
//                 <p>Email: hello@pixio.com</p>
//                 <p>Phone: (064) 332-1233</p>
//                 <div className="flex space-x-4 mb-6">
//                   <a href="#" className="text-blue-600 hover:text-blue-800">
//                     <FaFacebookF className="w-5 h-5" />
//                   </a>
//                   <a href="#" className="text-sky-400 hover:text-sky-600">
//                     <FaTwitter className="w-5 h-5" />
//                   </a>
//                   <a href="#" className="text-pink-500 hover:text-pink-700">
//                     <FaInstagram className="w-5 h-5" />
//                   </a>
//                 </div>
//                 <div className="pt-2">
//                   <h5 className="font-medium text-gray-900 mb-2">Payment Methods</h5>
//                   <div className="flex flex-wrap gap-2">
//                     { ['Visa', 'Mastercard', 'PayPal', 'ApplePay'].map((method) => (
//                       <div
//                         key={ method }
//                         className="bg-white px-3 py-1 rounded text-xs font-medium shadow-sm border border-gray-200"
//                       >
//                         { method }
//                       </div>
//                     )) }
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>



//         </div>

//         {/* Bottom Row */ }
//         <div className="border-t border-gray-200 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
//           <p className="text-gray-600 text-sm mb-4 md:mb-0">© 2024 Pixio. All rights reserved.</p>
//           <div className="flex space-x-6 text-sm">
//             <a href="#" className="text-gray-600 hover:text-gray-900">Privacy Policy</a>
//             <a href="#" className="text-gray-600 hover:text-gray-900">Terms of Service</a>
//             <a href="#" className="text-gray-600 hover:text-gray-900">Cookies</a>
//           </div>
//         </div>
//       </div>
//     </footer>
//   );
// };

// export default Footer;

import React from 'react';
import { FaFacebookF, FaTwitter, FaInstagram, FaPinterestP, FaYoutube } from 'react-icons/fa';
import { SiVisa, SiMastercard, SiPaypal, SiApplepay } from 'react-icons/si';

const Footer = () => {
  return (
    <footer className="bg-gray-50 border-t border-gray-200 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand & Description */ }
          <div className="lg:col-span-1">
            <div className="flex items-center mb-6">
              <div className="bg-yellow-400 p-2 rounded-lg mr-3 transform hover:rotate-12 transition duration-300">
                <div className="w-6 h-6 bg-orange-500 rounded"></div>
              </div>
              <span className="text-2xl font-bold text-gray-900">Pixio</span>
            </div>
            <p className="text-gray-600 mb-6 leading-relaxed">
              Sustainable fashion for the next generation. Quality pre-loved clothing that doesn't cost the earth.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-600 hover:text-blue-600 transition-colors duration-300">
                <FaFacebookF className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-600 hover:text-sky-400 transition-colors duration-300">
                <FaTwitter className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-600 hover:text-pink-600 transition-colors duration-300">
                <FaInstagram className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-600 hover:text-red-600 transition-colors duration-300">
                <FaPinterestP className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-600 hover:text-red-700 transition-colors duration-300">
                <FaYoutube className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */ }
          <div className=' flex justify-between items-center'>


            <div>
              <h4 className="font-semibold text-gray-900 mb-6 text-lg">Quick Links</h4>
              <div className="space-y-3 text-gray-600">
                <a href="#" className="block hover:text-gray-900 transition-colors duration-300">About Us</a>
                <a href="#" className="block hover:text-gray-900 transition-colors duration-300">Sustainability</a>
                <a href="#" className="block hover:text-gray-900 transition-colors duration-300">Blog</a>
                <a href="#" className="block hover:text-gray-900 transition-colors duration-300">Contact</a>
                <a href="#" className="block hover:text-gray-900 transition-colors duration-300">FAQs</a>
              </div>
            </div>

            {/* Customer Service */ }
            <div>
              <h4 className="font-semibold text-gray-900 mb-6 text-lg">Customer Service</h4>
              <div className="space-y-3 text-gray-600">
                <a href="#" className="block hover:text-gray-900 transition-colors duration-300">Shipping Policy</a>
                <a href="#" className="block hover:text-gray-900 transition-colors duration-300">Returns & Exchanges</a>
                <a href="#" className="block hover:text-gray-900 transition-colors duration-300">Payment Methods</a>
                <a href="#" className="block hover:text-gray-900 transition-colors duration-300">Size Guide</a>
                <a href="#" className="block hover:text-gray-900 transition-colors duration-300">Product Care</a>
              </div>
            </div>


            {/* Contact & Newsletter */ }
            <div>
              <h4 className="font-semibold text-gray-900 mb-6 text-lg">Contact Info</h4>
              <div className="space-y-3 text-gray-600 mb-6">
                <p className="flex items-start">
                  <svg className="w-5 h-5 mr-2 mt-0.5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={ 2 } d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={ 2 } d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  451 Wall Street, UK, London
                </p>
                <p className="flex items-center">
                  <svg className="w-5 h-5 mr-2 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={ 2 } d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  hello@pixio.com
                </p>
                <p className="flex items-center">
                  <svg className="w-5 h-5 mr-2 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={ 2 } d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  (064) 332-1233
                </p>
              </div>
            </div>
            </div>


            <div className="mt-8">
              <h4 className="font-semibold text-gray-900 mb-4 text-lg">Newsletter</h4>
              <p className="text-gray-600 mb-4 text-sm">Subscribe for updates and exclusive offers</p>
              <div className="flex">
                <input
                  type="email"
                  placeholder="Your email"
                  className="px-4 py-2 w-full border border-gray-300 rounded-l focus:outline-none focus:ring-2 focus:ring-yellow-400"
                />
                <button className="bg-yellow-400 hover:bg-yellow-500 text-gray-900 px-4 py-2 rounded-r transition-colors duration-300">
                  Subscribe
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Payment & Copyright */ }
        <div className="border-t border-gray-200 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <div className="flex items-center space-x-4 mb-4 md:mb-0">
            <span className="text-gray-600 text-sm">We accept:</span>
            <div className="flex space-x-2">
              <SiVisa className="w-8 h-6 text-gray-700" />
              <SiMastercard className="w-8 h-6 text-gray-700" />
              <SiPaypal className="w-8 h-6 text-gray-700" />
              <SiApplepay className="w-8 h-6 text-gray-700" />
            </div>
          </div>

          <div className="flex flex-col md:flex-row items-center space-y-2 md:space-y-0 md:space-x-6 text-sm">
            <p className="text-gray-600">© 2024 Pixio. All rights reserved.</p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-600 hover:text-gray-900 transition-colors duration-300">Privacy Policy</a>
              <a href="#" className="text-gray-600 hover:text-gray-900 transition-colors duration-300">Terms of Service</a>
              <a href="#" className="text-gray-600 hover:text-gray-900 transition-colors duration-300">Cookies</a>
            </div>
          </div>
        </div>
      
    </footer>
  );
};

export default Footer;