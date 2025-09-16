import React from 'react';


const projects = [
  {
    id: 1,
    title: "Mobile App Design",
    category: "App Design",
    image: "https://pixio.dexignzone.com/tailwind/images/projects/pic1.jpg"
  },
  {
    id: 2,
    title: "Website Redesign",
    category: "Web Design",
    image: "https://pixio.dexignzone.com/tailwind/images/projects/pic2.jpg"
  },
  {
    id: 3,
    title: "Brand Identity",
    category: "Branding",
    image: "https://pixio.dexignzone.com/tailwind/images/projects/pic3.jpg"
  },
  {
    id: 4,
    title: "Social Media Campaign",
    category: "Marketing",
    image: "https://pixio.dexignzone.com/tailwind/images/projects/pic4.jpg"
  }
];

const Portfolio = () => {

  return (
    <section id="portfolio" className="py-20 bg-light">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="text-primary font-medium">Our Work</span>
          <h2 className="text-3xl md:text-4xl font-bold text-dark mt-2">
            Our Latest Projects
          </h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {projects.map((project) => (
            <div key={project.id} className="relative group overflow-hidden rounded-lg">
              <img 
                src={project.image} 
                alt={project.title} 
                className="w-full h-64 object-cover transition duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition">
                <div className="text-center text-white p-4">
                  <h3 className="text-xl font-semibold">{project.title}</h3>
                  <p className="text-sm">{project.category}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="text-center mt-10">
          <button className="border border-primary text-primary px-8 py-3 rounded-md hover:bg-primary hover:text-white transition">
            View All Projects
          </button>
        </div>
      </div>
    </section>
  );
};

export default Portfolio;