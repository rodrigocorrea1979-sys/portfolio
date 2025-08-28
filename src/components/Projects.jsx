import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiGithub, FiExternalLink, FiCode, FiSmartphone, FiGlobe } from 'react-icons/fi'

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState('all')

  const projects = [
    {
      id: 1,
      title: 'E-Commerce Platform',
      description: 'A full-stack e-commerce platform built with React, Node.js, and MongoDB. Features include user authentication, product management, shopping cart, and payment integration.',
      image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=500&h=300&fit=crop',
      category: 'web',
      technologies: ['React', 'Node.js', 'MongoDB', 'Stripe'],
      github: 'https://github.com/yourusername/ecommerce',
      live: 'https://ecommerce-demo.com',
      featured: true
    },
    {
      id: 2,
      title: 'Task Management App',
      description: 'A collaborative task management application with real-time updates, drag-and-drop functionality, and team collaboration features.',
      image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=500&h=300&fit=crop',
      category: 'web',
      technologies: ['Vue.js', 'Firebase', 'Vuex', 'Vuetify'],
      github: 'https://github.com/yourusername/task-manager',
      live: 'https://task-manager-demo.com',
      featured: true
    },
    {
      id: 3,
      title: 'Fitness Tracking Mobile App',
      description: 'A React Native mobile app for tracking workouts, nutrition, and fitness goals with social features and progress analytics.',
      image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=500&h=300&fit=crop',
      category: 'mobile',
      technologies: ['React Native', 'Redux', 'Firebase', 'Charts.js'],
      github: 'https://github.com/yourusername/fitness-app',
      live: null,
      featured: true
    },
    {
      id: 4,
      title: 'Weather Dashboard',
      description: 'A weather dashboard with real-time data, interactive maps, and detailed forecasts using multiple weather APIs.',
      image: 'https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?w=500&h=300&fit=crop',
      category: 'web',
      technologies: ['JavaScript', 'OpenWeather API', 'Chart.js', 'CSS3'],
      github: 'https://github.com/yourusername/weather-dashboard',
      live: 'https://weather-dashboard-demo.com',
      featured: false
    },
    {
      id: 5,
      title: 'Portfolio Website',
      description: 'A modern, responsive portfolio website built with React and Framer Motion for smooth animations and interactions.',
      image: 'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=500&h=300&fit=crop',
      category: 'web',
      technologies: ['React', 'Framer Motion', 'CSS3', 'Vite'],
      github: 'https://github.com/yourusername/portfolio',
      live: 'https://your-portfolio.com',
      featured: false
    },
    {
      id: 6,
      title: 'Social Media Dashboard',
      description: 'A comprehensive social media management dashboard with analytics, scheduling, and content management features.',
      image: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=500&h=300&fit=crop',
      category: 'web',
      technologies: ['React', 'Node.js', 'PostgreSQL', 'Socket.io'],
      github: 'https://github.com/yourusername/social-dashboard',
      live: 'https://social-dashboard-demo.com',
      featured: false
    }
  ]

  const filters = [
    { id: 'all', label: 'All Projects', icon: FiGlobe },
    { id: 'web', label: 'Web Apps', icon: FiCode },
    { id: 'mobile', label: 'Mobile Apps', icon: FiSmartphone }
  ]

  const filteredProjects = activeFilter === 'all' 
    ? projects 
    : projects.filter(project => project.category === activeFilter)

  const handleFilterChange = (filterId) => {
    setActiveFilter(filterId)
  }

  const handleKeyDown = (e, filterId) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      handleFilterChange(filterId)
    }
  }

  return (
    <section id="projects" className="section" aria-labelledby="projects-title">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 id="projects-title" className="text-4xl md:text-5xl font-bold mb-4">
            My <span className="gradient-text">Projects</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Here are some of the projects I've worked on. Each one represents a unique challenge and learning experience.
          </p>
        </motion.div>

        {/* Filter Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-4 mb-12"
          role="tablist"
          aria-label="Filter projects by category"
        >
          {filters.map((filter) => (
            <motion.button
              key={filter.id}
              onClick={() => handleFilterChange(filter.id)}
              onKeyDown={(e) => handleKeyDown(e, filter.id)}
              className={`flex items-center gap-2 px-6 py-3 rounded-lg transition-all duration-200 ${
                activeFilter === filter.id
                  ? 'bg-purple-600 text-white'
                  : 'bg-gray-800/50 text-gray-300 hover:bg-gray-700/50'
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              role="tab"
              aria-selected={activeFilter === filter.id}
              aria-controls={`projects-${filter.id}`}
              tabIndex={activeFilter === filter.id ? 0 : -1}
            >
              <filter.icon size={18} aria-hidden="true" />
              {filter.label}
            </motion.button>
          ))}
        </motion.div>

        {/* Projects Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeFilter}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
            role="tabpanel"
            id={`projects-${activeFilter}`}
            aria-labelledby={`filter-${activeFilter}`}
          >
            {filteredProjects.map((project, index) => (
              <motion.article
                key={project.id}
                className="bg-gray-800/30 rounded-lg overflow-hidden backdrop-blur-sm"
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ scale: 1.02, y: -5 }}
                role="article"
                aria-labelledby={`project-title-${project.id}`}
              >
                {/* Project Image */}
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={project.image}
                    alt={`Screenshot of ${project.title}`}
                    className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                    loading="lazy"
                  />
                  {project.featured && (
                    <div className="absolute top-4 left-4 bg-purple-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                      Featured
                    </div>
                  )}
                </div>

                {/* Project Content */}
                <div className="p-6">
                  <h3 id={`project-title-${project.id}`} className="text-xl font-semibold mb-3">{project.title}</h3>
                  <p className="text-gray-400 text-sm mb-4 line-clamp-3">
                    {project.description}
                  </p>

                  {/* Technologies */}
                  <div className="flex flex-wrap gap-2 mb-6" role="list" aria-label={`Technologies used in ${project.title}`}>
                    {project.technologies.map((tech, techIndex) => (
                      <span
                        key={techIndex}
                        className="bg-gray-700/50 text-gray-300 px-3 py-1 rounded-full text-xs"
                        role="listitem"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Project Links */}
                  <div className="flex gap-3" role="group" aria-label={`Links for ${project.title}`}>
                    {project.github && (
                      <motion.a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors duration-200"
                        whileHover={{ scale: 1.05 }}
                        aria-label={`View source code for ${project.title} (opens in new tab)`}
                      >
                        <FiGithub size={18} aria-hidden="true" />
                        Code
                      </motion.a>
                    )}
                    {project.live && (
                      <motion.a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors duration-200"
                        whileHover={{ scale: 1.05 }}
                        aria-label={`View live demo of ${project.title} (opens in new tab)`}
                      >
                        <FiExternalLink size={18} aria-hidden="true" />
                        Live Demo
                      </motion.a>
                    )}
                  </div>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <p className="text-gray-400 mb-6">
            Want to see more of my work or discuss a potential collaboration?
          </p>
          <motion.a
            href="#contact"
            className="btn btn-primary"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            aria-label="Contact me to discuss collaboration opportunities"
          >
            Get In Touch
          </motion.a>
        </motion.div>
      </div>
    </section>
  )
}

export default Projects
