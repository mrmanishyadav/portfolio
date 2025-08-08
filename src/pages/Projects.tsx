import React, { useState } from 'react';
import { Github, ExternalLink, Filter, Star, Calendar, Users } from 'lucide-react';

const Projects = () => {
  const [filter, setFilter] = useState('All');
  
  const projects = [
    {
      title: 'E-Commerce Platform',
      category: 'Web App',
      description: 'Full-stack e-commerce solution with React, Node.js, and MongoDB. Features include user authentication, payment processing, and admin dashboard.',
      tech: ['React', 'Node.js', 'MongoDB', 'Stripe', 'JWT'],
      image: 'https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg?auto=compress&cs=tinysrgb&w=800',
      github: 'https://github.com',
      live: 'https://example.com',
      featured: true,
      stars: 124,
      date: '2024',
      team: 'Solo Project'
    },
    {
      title: '3D Portfolio Website',
      category: '3D/WebGL',
      description: 'Interactive 3D portfolio built with Three.js and React. Features immersive 3D models, animations, and responsive design.',
      tech: ['Three.js', 'React', 'GSAP', 'Blender', 'WebGL'],
      image: 'https://images.pexels.com/photos/3861958/pexels-photo-3861958.jpeg?auto=compress&cs=tinysrgb&w=800',
      github: 'https://github.com',
      live: 'https://example.com',
      featured: true,
      stars: 89,
      date: '2024',
      team: 'Solo Project'
    },
    {
      title: 'Task Management App',
      category: 'Web App',
      description: 'Collaborative task management tool with real-time updates, drag-and-drop functionality, and team collaboration features.',
      tech: ['React', 'Firebase', 'Tailwind CSS', 'Socket.io', 'Redux'],
      image: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=800',
      github: 'https://github.com',
      live: 'https://example.com',
      featured: false,
      stars: 67,
      date: '2023',
      team: '3 Developers'
    },
    {
      title: 'Weather Dashboard',
      category: 'Web App',
      description: 'Beautiful weather application with animations, forecasts, and location-based weather data using OpenWeather API.',
      tech: ['React', 'OpenWeather API', 'Chart.js', 'CSS3', 'Geolocation'],
      image: 'https://images.pexels.com/photos/3184339/pexels-photo-3184339.jpeg?auto=compress&cs=tinysrgb&w=800',
      github: 'https://github.com',
      live: 'https://example.com',
      featured: false,
      stars: 45,
      date: '2023',
      team: 'Solo Project'
    },
    {
      title: 'AR Product Viewer',
      category: '3D/WebGL',
      description: 'Augmented reality product visualization using WebXR. Allows users to view 3D products in their real environment.',
      tech: ['WebXR', 'Three.js', 'React', 'A-Frame', 'WebGL'],
      image: 'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=800',
      github: 'https://github.com',
      live: 'https://example.com',
      featured: true,
      stars: 156,
      date: '2024',
      team: '2 Developers'
    },
    {
      title: 'Fitness Tracker Mobile App',
      category: 'Mobile App',
      description: 'Cross-platform fitness tracking app with social features, workout plans, and progress tracking.',
      tech: ['React Native', 'Firebase', 'Chart.js', 'Redux', 'Expo'],
      image: 'https://images.pexels.com/photos/3184357/pexels-photo-3184357.jpeg?auto=compress&cs=tinysrgb&w=800',
      github: 'https://github.com',
      live: 'https://example.com',
      featured: false,
      stars: 78,
      date: '2023',
      team: 'Solo Project'
    },
    {
      title: 'AI Chat Application',
      category: 'AI/ML',
      description: 'Real-time chat application with AI-powered responses, sentiment analysis, and smart suggestions.',
      tech: ['React', 'Node.js', 'OpenAI API', 'Socket.io', 'MongoDB'],
      image: 'https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg?auto=compress&cs=tinysrgb&w=800',
      github: 'https://github.com',
      live: 'https://example.com',
      featured: true,
      stars: 203,
      date: '2024',
      team: '4 Developers'
    },
    {
      title: 'Blockchain Voting System',
      category: 'Blockchain',
      description: 'Secure voting system built on Ethereum blockchain with smart contracts and transparent vote counting.',
      tech: ['Solidity', 'Web3.js', 'React', 'Ethereum', 'MetaMask'],
      image: 'https://images.pexels.com/photos/3861958/pexels-photo-3861958.jpeg?auto=compress&cs=tinysrgb&w=800',
      github: 'https://github.com',
      live: 'https://example.com',
      featured: false,
      stars: 92,
      date: '2023',
      team: '2 Developers'
    }
  ];

  const categories = ['All', 'Web App', '3D/WebGL', 'Mobile App', 'AI/ML', 'Blockchain'];
  
  const filteredProjects = filter === 'All' 
    ? projects 
    : projects.filter(project => project.category === filter);

  const featuredProjects = projects.filter(project => project.featured);

  return (
    <div className="min-h-screen pt-20 pb-16">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 animate-slide-up">
            <span className="text-gradient">
              My Projects
            </span>
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto animate-fade-in">
            A showcase of my creative and technical achievements across various domains
          </p>
        </div>

        {/* Featured Projects */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold text-white mb-8 flex items-center animate-slide-in-left">
            <Star className="w-8 h-8 text-yellow-400 mr-3 animate-glow" />
            Featured Projects
          </h2>
          <div className="grid lg:grid-cols-2 gap-8">
            {featuredProjects.slice(0, 2).map((project, index) => (
              <div key={index} className="group relative bg-gray-800/50 backdrop-blur-sm rounded-2xl overflow-hidden hover-lift card-hover animate-zoom-in border border-gray-700/50" style={{ animationDelay: `${index * 0.2}s` }}>
                <div className="relative overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent opacity-60"></div>
                  <div className="absolute top-4 right-4 flex space-x-2">
                    <a
                      href={project.github}
                      className="w-10 h-10 bg-gray-900/80 rounded-full flex items-center justify-center hover:bg-blue-600 transition-all duration-300 hover:scale-110 hover-glow"
                    >
                      <Github className="w-5 h-5 text-white" />
                    </a>
                    <a
                      href={project.live}
                      className="w-10 h-10 bg-gray-900/80 rounded-full flex items-center justify-center hover:bg-purple-600 transition-all duration-300 hover:scale-110 hover-glow"
                    >
                      <ExternalLink className="w-5 h-5 text-white" />
                    </a>
                  </div>
                  <div className="absolute top-4 left-4">
                    <span className="bg-yellow-500 text-black px-3 py-1 rounded-full text-sm font-semibold flex items-center animate-pulse">
                      <Star className="w-3 h-3 mr-1 animate-glow" />
                      Featured
                    </span>
                  </div>
                </div>
                
                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-2xl font-semibold text-white group-hover:text-blue-400 transition-colors">{project.title}</h3>
                    <span className="text-xs bg-blue-600 text-white px-3 py-1 rounded-full">
                      {project.category}
                    </span>
                  </div>
                  
                  <p className="text-gray-400 mb-4">{project.description}</p>
                  
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-4 text-sm text-gray-500">
                      <div className="flex items-center">
                        <Star className="w-4 h-4 mr-1 animate-pulse" />
                        {project.stars}
                      </div>
                      <div className="flex items-center">
                        <Calendar className="w-4 h-4 mr-1" />
                        {project.date}
                      </div>
                      <div className="flex items-center">
                        <Users className="w-4 h-4 mr-1" />
                        {project.team}
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech, techIndex) => (
                      <span
                        key={techIndex}
                        className="text-xs bg-gray-700 text-gray-300 px-3 py-1 rounded-full hover:bg-blue-600 hover:text-white transition-colors cursor-pointer"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Filter Bar */}
        <div className="flex flex-wrap justify-center gap-4 mb-12 animate-slide-up">
          <Filter className="w-5 h-5 text-gray-400 mt-1 animate-float" />
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setFilter(category)}
              className={`px-6 py-2 rounded-full transition-all duration-300 hover:scale-105 ${
                filter === category
                  ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg shadow-blue-500/30'
                  : 'bg-gray-700 text-gray-300 hover:bg-gray-600 hover-lift'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* All Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, index) => (
            <div key={index} className="group relative bg-gray-800/50 backdrop-blur-sm rounded-xl overflow-hidden hover-lift card-hover animate-zoom-in border border-gray-700/50" style={{ animationDelay: `${index * 0.1}s` }}>
              <div className="relative overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent opacity-60"></div>
                <div className="absolute top-4 right-4 flex space-x-2">
                  <a
                    href={project.github}
                    className="w-8 h-8 bg-gray-900/80 rounded-full flex items-center justify-center hover:bg-blue-600 transition-all duration-300 hover:scale-110"
                  >
                    <Github className="w-4 h-4 text-white" />
                  </a>
                  <a
                    href={project.live}
                    className="w-8 h-8 bg-gray-900/80 rounded-full flex items-center justify-center hover:bg-purple-600 transition-all duration-300 hover:scale-110"
                  >
                    <ExternalLink className="w-4 h-4 text-white" />
                  </a>
                </div>
                {project.featured && (
                  <div className="absolute top-4 left-4">
                    <span className="bg-yellow-500 text-black px-2 py-1 rounded-full text-xs font-semibold animate-pulse">
                      Featured
                    </span>
                  </div>
                )}
              </div>
              
              <div className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-xl font-semibold text-white group-hover:text-blue-400 transition-colors">{project.title}</h3>
                  <span className="text-xs bg-blue-600 text-white px-2 py-1 rounded-full">
                    {project.category}
                  </span>
                </div>
                
                <p className="text-gray-400 text-sm mb-4 line-clamp-2">{project.description}</p>
                
                <div className="flex items-center justify-between mb-4 text-xs text-gray-500">
                  <div className="flex items-center">
                    <Star className="w-3 h-3 mr-1 animate-pulse" />
                    {project.stars}
                  </div>
                  <div className="flex items-center">
                    <Calendar className="w-3 h-3 mr-1" />
                    {project.date}
                  </div>
                </div>
                
                <div className="flex flex-wrap gap-1">
                  {project.tech.slice(0, 3).map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="text-xs bg-gray-700 text-gray-300 px-2 py-1 rounded-full hover:bg-blue-600 hover:text-white transition-colors cursor-pointer"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.tech.length > 3 && (
                    <span className="text-xs bg-gray-700 text-gray-300 px-2 py-1 rounded-full">
                      +{project.tech.length - 3}
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="mt-20 text-center animate-fade-in">
          <div className="bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-2xl p-8 backdrop-blur-sm border border-blue-500/30 hover-lift">
            <h3 className="text-2xl font-bold text-white mb-4 text-gradient">Interested in Working Together?</h3>
            <p className="text-gray-300 mb-6 animate-slide-up">
              I'm always open to discussing new projects and opportunities.
            </p>
            <button className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-8 py-3 rounded-full font-semibold hover:scale-110 transition-all duration-300 hover-glow animate-bounce-slow">
              Get In Touch
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Projects;