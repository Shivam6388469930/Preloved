import React from 'react';

const blogPosts = [
  {
    id: 1,
    title: "How to improve your website design",
    date: "May 15, 2023",
    author: "John Smith",
    excerpt: "Learn the best practices for creating a website that converts visitors into customers.",
    image: "https://pixio.dexignzone.com/tailwind/images/blog/img1.jpg"
  },
  {
    id: 2,
    title: "The future of web development",
    date: "June 2, 2023",
    author: "Sarah Johnson",
    excerpt: "Discover the latest trends and technologies shaping the future of web development.",
    image: "https://pixio.dexignzone.com/tailwind/images/blog/img2.jpg"
  },
  {
    id: 3,
    title: "Marketing strategies for 2023",
    date: "June 18, 2023",
    author: "Michael Brown",
    excerpt: "Effective marketing strategies to grow your business in the current digital landscape.",
    image: "https://pixio.dexignzone.com/tailwind/images/blog/img3.jpg"
  }
];

const Blog = () => {
  return (
    <section id="blog" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="text-primary font-medium">Our Blog</span>
          <h2 className="text-3xl md:text-4xl font-bold text-dark mt-2">
            Latest News & Articles
          </h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {blogPosts.map((post) => (
            <div key={post.id} className="bg-light rounded-lg overflow-hidden hover:shadow-lg transition">
              <img 
                src={post.image} 
                alt={post.title} 
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <div className="flex items-center text-sm text-gray-500 mb-3">
                  <span>{post.date}</span>
                  <span className="mx-2">•</span>
                  <span>By {post.author}</span>
                </div>
                <h3 className="text-xl font-semibold text-dark mb-3 hover:text-primary transition">
                  <a href="#">{post.title}</a>
                </h3>
                <p className="text-gray-600 mb-4">{post.excerpt}</p>
                <a href="#" className="text-primary font-medium hover:underline">Read More</a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Blog;