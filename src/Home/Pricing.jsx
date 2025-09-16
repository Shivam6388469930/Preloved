// // import React from 'react';

// // const plans = [
// //   {
// //     name: "Basic",
// //     price: "$29",
// //     period: "month",
// //     features: [
// //       "10 Projects",
// //       "5 GB Storage",
// //       "Basic Support",
// //       "Collaboration"
// //     ],
// //     featured: false
// //   },
// //   {
// //     name: "Standard",
// //     price: "$59",
// //     period: "month",
// //     features: [
// //       "50 Projects",
// //       "50 GB Storage",
// //       "Priority Support",
// //       "Collaboration",
// //       "Analytics"
// //     ],
// //     featured: true
// //   },
// //   {
// //     name: "Premium",
// //     price: "$99",
// //     period: "month",
// //     features: [
// //       "Unlimited Projects",
// //       "500 GB Storage",
// //       "24/7 Support",
// //       "Collaboration",
// //       "Analytics",
// //       "API Access"
// //     ],
// //     featured: false
// //   }
// // ];

// // const Pricing = () => {
// //   return (
// //     <section id="pricing" className="py-20 bg-light">
// //       <div className="container mx-auto px-4">
// //         <div className="text-center mb-16">
// //           <span className="text-primary font-medium">Pricing</span>
// //           <h2 className="text-3xl md:text-4xl font-bold text-dark mt-2">
// //             Choose Your Plan
// //           </h2>
// //         </div>
        
// //         <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
// //           {plans.map((plan, index) => (
// //             <div 
// //               key={index} 
// //               className={`bg-white p-8 rounded-lg shadow-md ${
// //                 plan.featured ? "border-2 border-primary transform scale-105" : ""
// //               }`}
// //             >
// //               {plan.featured && (
// //                 <div className="bg-primary text-white text-xs font-bold px-3 py-1 rounded-full inline-block mb-4">
// //                   Popular
// //                 </div>
// //               )}
// //               <h3 className="text-2xl font-bold text-dark mb-2">{plan.name}</h3>
// //               <div className="mb-6">
// //                 <span className="text-4xl font-bold text-primary">{plan.price}</span>
// //                 <span className="text-gray-600">/{plan.period}</span>
// //               </div>
// //               <ul className="mb-8 space-y-3">
// //                 {plan.features.map((feature, i) => (
// //                   <li key={i} className="flex items-center">
// //                     <svg className="w-5 h-5 text-primary mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
// //                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
// //                     </svg>
// //                     {feature}
// //                   </li>
// //                 ))}
// //               </ul>
// //               <button 
// //                 className={`w-full py-3 rounded-md font-medium ${
// //                   plan.featured 
// //                     ? "bg-primary text-white hover:bg-blue-600" 
// //                     : "border border-primary text-primary hover:bg-primary hover:text-white"
// //                 } transition`}
// //               >
// //                 Get Started
// //               </button>
// //             </div>
// //           ))}
// //         </div>
// //       </div>
// //     </section>
// //   );
// // };

// // export default Pricing;

// <section className="py-12 bg-gradient-to-r from-yellow-50 to-orange-50 ">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
//             {stats.map((stat, index) => (
//               <motion.div 
//                 key={index}
//                 initial={{ y: 20, opacity: 0 }}
//                 whileInView={{ y: 0, opacity: 1 }}
//                 transition={{ delay: index * 0.1 }}
//                 viewport={{ once: true }}
//                 className="bg-white p-6 rounded-xl shadow-sm text-center"
//               >
//                 <p className="text-3xl font-bold text-gray-900 mb-2">{stat.value}</p>
//                 <p className="text-gray-600">{stat.label}</p>
//               </motion.div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Categories Section */}
//       <section className="py-16 bg-white">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="text-center mb-12">
//             <motion.div 
//               initial={{ scale: 0 }}
//               whileInView={{ scale: 1 }}
//               transition={{ type: "spring" }}
//               viewport={{ once: true }}
//               className="inline-flex items-center justify-center w-16 h-16 bg-yellow-300 rounded-full mb-4"
//             >
//               <span className="text-2xl">↓</span>
//             </motion.div>
//             <h2 className="text-3xl font-bold text-gray-900 mb-2">Shop By Category</h2>
//             <p className="text-gray-600 max-w-2xl mx-auto">Discover pre-loved treasures in our carefully curated categories</p>
//           </div>
//           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
//             {categories.map((category, index) => (
//               <motion.div
//                 key={index}
//                 whileHover={{ y: -10 }}
//                 className={`${category.bgColor} rounded-3xl p-6 relative overflow-hidden h-64 group cursor-pointer`}
//               >
//                 <img
//                   src={category.image}
//                   alt={category.name}
//                   className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
//                 />
//                 <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
//                 <div className="absolute bottom-6 left-6">
//                   <h3 className="text-xl font-bold text-white mb-1">{category.name}</h3>
//                   <p className="text-sm text-white/80">{category.items}</p>
//                 </div>
//               </motion.div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Trending Products */}
//       <section className="py-16 bg-gray-50">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="flex flex-col md:flex-row justify-between items-center mb-8">
//             <div className="mb-4 md:mb-0">
//               <h2 className="text-3xl font-bold text-gray-900 mb-2">Trending Now</h2>
//               <p className="text-gray-600">The most loved pre-loved items this week</p>
//             </div>
//             <button className="bg-black text-white px-6 py-3 rounded-lg hover:bg-gray-800 transition-colors font-medium flex items-center">
//               View All <ArrowRight className="w-4 h-4 ml-2" />
//             </button>
//           </div>
//           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
//             {trendingProducts.map((product) => (
//               <motion.div 
//                 key={product.id}
//                 whileHover={{ scale: 1.03 }}
//                 className="group cursor-pointer"
//               >
//                 <div className={`${product.bgColor} rounded-3xl p-6 relative overflow-hidden h-80 mb-4 shadow-md`}>
//                   <div className="absolute top-4 left-4 bg-white px-3 py-1 rounded-full text-xs font-medium z-10">
//                     {product.discount}
//                   </div>
//                   <div className="absolute top-4 right-4 space-y-2 z-10">
//                     <button 
//                       onClick={() => toggleLike(product.id)}
//                       className={`w-8 h-8 rounded-full flex items-center justify-center ${likedProducts.includes(product.id) ? 'bg-red-500 text-white' : 'bg-gray-500 bg-opacity-50 text-white hover:bg-opacity-70'}`}
//                     >
//                       <Heart className="w-4 h-4" fill={likedProducts.includes(product.id) ? 'white' : 'none'} />
//                     </button>
//                     <button className="w-8 h-8 bg-gray-500 bg-opacity-50 rounded-full flex items-center justify-center text-white hover:bg-opacity-70">
//                       <ShoppingCart className="w-4 h-4" />
//                     </button>
//                   </div>
//                   <img
//                     src={product.image}
//                     alt={product.name}
//                     className="absolute inset-0 w-full h-full object-cover group-hover:opacity-90 transition-opacity"
//                   />
//                   <div className="absolute bottom-0 left-0 right-0 bg-white bg-opacity-90 p-4 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
//                     <div className="flex justify-between items-center mb-2">
//                       <span className="text-xs font-medium bg-green-100 text-green-800 px-2 py-1 rounded">{product.condition} Condition</span>
//                       <div className="flex items-center">
//                         <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
//                         <span className="text-sm ml-1">{product.rating}</span>
//                         <span className="text-xs text-gray-500 ml-1">({product.reviews})</span>
//                       </div>
//                     </div>
//                     <p className="text-xs text-gray-600">{product.sustainability}</p>
//                   </div>
//                 </div>
//                 <h3 className="font-medium text-gray-900 mb-1 group-hover:text-red-500 transition-colors">
//                   {product.name}
//                 </h3>
//                 <div className="flex items-center">
//                   <p className="text-lg font-bold text-gray-900">${product.price}</p>
//                   <p className="text-sm text-gray-500 line-through ml-2">${product.originalPrice}</p>
//                 </div>
//               </motion.div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Video Section */}
//       <section className="py-16 bg-gradient-to-r from-orange-100 to-yellow-100">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <motion.div 
//             whileHover={{ scale: 1.01 }}
//             className="relative rounded-3xl overflow-hidden h-96 shadow-2xl"
//           >
//             <img
//               src="https://images.unsplash.com/photo-1483985988355-763728e1935b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80"
//               alt="Fashion Video"
//               className="w-full h-full object-cover"
//             />
//             <div className="absolute inset-0 bg-black bg-opacity-30 flex items-center justify-center">
//               <motion.div 
//                 whileHover={{ scale: 1.1 }}
//                 whileTap={{ scale: 0.9 }}
//                 className="text-center cursor-pointer"
//               >
//                 <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mb-4 mx-auto">
//                   <Play className="w-8 h-8 text-gray-800 ml-1" />
//                 </div>
//                 <div className="text-white text-sm tracking-wider font-medium">OUR STORY</div>
//                 <h3 className="text-3xl font-bold text-white mt-2">Why Secondhand Matters</h3>
//               </motion.div>
//             </div>
//           </motion.div>
//         </div>
//       </section>

//       {/* Most Popular Products */}
//       <section className="py-16 bg-white">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="flex flex-col md:flex-row justify-between items-center mb-8">
//             <h2 className="text-3xl font-bold text-gray-900 mb-4 md:mb-0">
//               Most Popular Picks
//             </h2>
//             <div className="flex flex-wrap gap-2">
//               <button className="bg-black text-white px-4 py-2 rounded-full text-sm font-medium">
//                 ALL
//               </button>
//               <button className="bg-gray-100 text-gray-700 px-4 py-2 rounded-full text-sm font-medium hover:bg-gray-200">
//                 Dresses
//               </button>
//               <button className="bg-gray-100 text-gray-700 px-4 py-2 rounded-full text-sm font-medium hover:bg-gray-200">
//                 Tops
//               </button>
//               <button className="bg-gray-100 text-gray-700 px-4 py-2 rounded-full text-sm font-medium hover:bg-gray-200">
//                 Outerwear
//               </button>
//               <button className="bg-gray-100 text-gray-700 px-4 py-2 rounded-full text-sm font-medium hover:bg-gray-200">
//                 Accessories
//               </button>
//             </div>
//           </div>
//           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
//             {popularProducts.map((product) => (
//               <motion.div 
//                 key={product.id}
//                 whileHover={{ scale: 1.03 }}
//                 className="group cursor-pointer"
//               >
//                 <div className={`${product.bgColor} rounded-3xl p-6 relative overflow-hidden h-80 mb-4 shadow-md`}>
//                   <div className="absolute top-4 left-4 bg-white px-3 py-1 rounded-full text-xs font-medium z-10">
//                     {product.discount}
//                   </div>
//                   <div className="absolute top-4 right-4 space-y-2 z-10">
//                     <button 
//                       onClick={() => toggleLike(product.id)}
//                       className={`w-8 h-8 rounded-full flex items-center justify-center ${likedProducts.includes(product.id) ? 'bg-red-500 text-white' : 'bg-gray-500 bg-opacity-50 text-white hover:bg-opacity-70'}`}
//                     >
//                       <Heart className="w-4 h-4" fill={likedProducts.includes(product.id) ? 'white' : 'none'} />
//                     </button>
//                     <button className="w-8 h-8 bg-gray-500 bg-opacity-50 rounded-full flex items-center justify-center text-white hover:bg-opacity-70">
//                       <ShoppingCart className="w-4 h-4" />
//                     </button>
//                   </div>
//                   <img
//                     src={product.image}
//                     alt={product.name}
//                     className="absolute inset-0 w-full h-full object-cover group-hover:opacity-90 transition-opacity"
//                   />
//                   <div className="absolute bottom-0 left-0 right-0 bg-white bg-opacity-90 p-4 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
//                     <div className="flex justify-between items-center mb-2">
//                       <span className="text-xs font-medium bg-green-100 text-green-800 px-2 py-1 rounded">{product.condition} Condition</span>
//                       <div className="flex items-center">
//                         <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
//                         <span className="text-sm ml-1">{product.rating}</span>
//                         <span className="text-xs text-gray-500 ml-1">({product.reviews})</span>
//                       </div>
//                     </div>
//                     <p className="text-xs text-gray-600">{product.sustainability}</p>
//                   </div>
//                 </div>
//                 <h3 className="font-medium text-gray-900 mb-1 group-hover:text-red-500 transition-colors">
//                   {product.name}
//                 </h3>
//                 <div className="flex items-center">
//                   <p className="text-lg font-bold text-gray-900">${product.price}</p>
//                   <p className="text-sm text-gray-500 line-through ml-2">${product.originalPrice}</p>
//                 </div>
//               </motion.div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Trusted Companies */}
//       <section className="py-16 bg-gradient-to-r from-pink-100 via-orange-100 to-yellow-100">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="flex flex-col md:flex-row items-center justify-between mb-12">
//             <div className="mb-6 md:mb-0">
//               <h2 className="text-3xl font-bold text-gray-900 mb-2">
//                 Trusted By Fashion Lovers
//               </h2>
//               <p className="text-xl text-gray-700">Featured in top publications</p>
//             </div>
//             <motion.div 
//               whileHover={{ rotate: 360 }}
//               className="w-16 h-16 bg-black rounded-full flex items-center justify-center"
//             >
//               <span className="text-white text-2xl">✱</span>
//             </motion.div>
//           </div>
//           <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
//             {trustedCompanies.map((company, index) => (
//               <motion.div 
//                 key={index}
//                 whileHover={{ scale: 1.1 }}
//                 className="bg-white rounded-xl p-6 flex items-center justify-center shadow-sm hover:shadow-md transition-shadow"
//               >
//                 <img 
//                   src={company.logo} 
//                   alt={company.name} 
//                   className="h-8 object-contain"
//                 />
//               </motion.div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Blog Section */}
//       <section className="py-16 bg-white">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="flex flex-col md:flex-row justify-between items-center mb-8">
//             <div className="mb-4 md:mb-0">
//               <h2 className="text-3xl font-bold text-gray-900 mb-2">
//                 The Pixio Journal
//               </h2>
//               <p className="text-gray-600">
//                 Sustainable fashion tips and thrifting guides
//               </p>
//             </div>
//             <button className="bg-black text-white px-6 py-3 rounded-lg hover:bg-gray-800 transition-colors font-medium flex items-center">
//               View All <ArrowRight className="w-4 h-4 ml-2" />
//             </button>
//           </div>
//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
//             {blogPosts.map((post, index) => (
//               <motion.div 
//                 key={index}
//                 whileHover={{ y: -10 }}
//                 className="group cursor-pointer"
//               >
//                 <div className="rounded-3xl overflow-hidden mb-4 relative">
//                   <img
//                     src={post.image}
//                     alt={post.title}
//                     className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500"
//                   />
//                   <div className="absolute bottom-4 left-4 bg-black text-white px-3 py-1 rounded text-xs font-medium">
//                     {post.date}
//                   </div>
//                 </div>
//                 <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-red-500 transition-colors">
//                   {post.title}
//                 </h3>
//                 <p className="text-gray-600 mb-4">{post.excerpt}</p>
//                 <button className="border border-gray-300 text-gray-700 px-6 py-2 rounded-lg hover:bg-gray-50 transition-colors flex items-center font-medium">
//                   READ MORE <ArrowRight className="w-4 h-4 ml-2" />
//                 </button>
//               </motion.div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Instagram Section */}
//       <section className="py-12 bg-gradient-to-r from-yellow-200 via-pink-200 to-purple-200">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="text-center">
//             <motion.div 
//               whileHover={{ scale: 1.05 }}
//               className="inline-flex items-center bg-white bg-opacity-80 px-6 py-3 rounded-full shadow-sm cursor-pointer"
//             >
//               <Instagram className="w-5 h-5 mr-2 text-pink-500" />
//               <span className="font-medium">Follow @PixioFashion</span>
//             </motion.div>
//             <p className="mt-4 text-gray-700">Tag #PixioStyle for a chance to be featured</p>
//           </div>
//           <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-1 mt-8">
//             {[1,2,3,4,5,6].map((item) => (
//               <motion.div 
//                 key={item}
//                 whileHover={{ scale: 1.05 }}
//                 className="aspect-square overflow-hidden cursor-pointer"
//               >
//                 <img 
//                   src={`https://source.unsplash.com/random/300x300/?fashion,outfit,${item}`}
//                   alt="Instagram post"
//                   className="w-full h-full object-cover hover:opacity-90 transition-opacity"
//                 />
//               </motion.div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Newsletter */}
//       <section className="py-16 bg-gray-900 text-white">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
//             <div>
//               <h2 className="text-3xl font-bold mb-4">Join the Pixio Community</h2>
//               <p className="text-gray-300 mb-6">
//                 Get exclusive deals, sustainable fashion tips, and first access to new arrivals.
//               </p>
//               <div className="flex">
//                 <input
//                   type="email"
//                   placeholder="Your Email Address"
//                   className="flex-1 px-6 py-4 bg-gray-700 rounded-l-lg focus:outline-none focus:ring-2 focus:ring-yellow-400"
//                 />
//                 <button className="bg-yellow-400 text-gray-900 px-6 py-4 rounded-r-lg hover:bg-yellow-500 transition-colors font-medium">
//                   SUBSCRIBE
//                 </button>
//               </div>
//               <p className="text-xs text-gray-400 mt-2">
//                 By subscribing, you agree to our Privacy Policy and consent to receive updates.
//               </p>
//             </div>
//             <div className="grid grid-cols-2 gap-4">
//               {[1,2,3,4].map((item) => (
//                 <motion.div 
//                   key={item}
//                   whileHover={{ y: -5 }}
//                   className="bg-gray-800 rounded-xl p-6 text-center cursor-pointer"
//                 >
//                   <div className="w-12 h-12 bg-yellow-400 rounded-full flex items-center justify-center mx-auto mb-4">
//                     {item === 1 && <Star className="w-6 h-6 text-gray-900" />}
//                     {item === 2 && <Heart className="w-6 h-6 text-gray-900" />}
//                     {item === 3 && <ShoppingCart className="w-6 h-6 text-gray-900" />}
//                     {item === 4 && <User className="w-6 h-6 text-gray-900" />}
//                   </div>
//                   <h3 className="font-medium mb-1">
//                     {item === 1 && 'Exclusive Deals'}
//                     {item === 2 && 'First Access'}
//                     {item === 3 && 'Member Discounts'}
//                     {item === 4 && 'Style Tips'}
//                   </h3>
//                   <p className="text-sm text-gray-400">
//                     {item === 1 && 'Up to 70% off'}
//                     {item === 2 && 'New arrivals'}
//                     {item === 3 && 'Extra 10% off'}
//                     {item === 4 && 'Weekly inspiration'}
//                   </p>
//                 </motion.div>
//               ))}
//             </div>
//           </div>
//         </div>
//       </section>

      
//     </div>

{/* Brands Section */}
      <div className="text-center mb-10" data-aos="fade-up">
        <h4 className="text-xl font-bold text-gray-800 mb-4">Popular brands, up to 90% off</h4>
        <div className="flex flex-wrap justify-center gap-4">
          {brands.map((brand, idx) => (
            <div
              key={idx}
              className="px-5 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:shadow-md hover:bg-gray-50 transition"
            >
              {brand}
            </div>
          ))}
        </div>
      </div>