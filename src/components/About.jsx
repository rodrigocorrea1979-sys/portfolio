import React from 'react'
import { motion } from 'framer-motion'
import { FiCode, FiUsers, FiAward, FiCoffee } from 'react-icons/fi'

const About = () => {
  const stats = [
    { icon: FiCode, number: '50+', label: 'Projects Completed' },
    { icon: FiUsers, number: '20+', label: 'Happy Clients' },
    { icon: FiAward, number: '5+', label: 'Years Experience' },
    { icon: FiCoffee, number: '1000+', label: 'Cups of Coffee' }
  ]

  return (
    <section id="about" className="section" aria-labelledby="about-title">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 id="about-title" className="text-4xl md:text-5xl font-bold mb-4">
            About <span className="gradient-text">Me</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Get to know me better and discover what drives my passion for creating amazing digital experiences.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* About Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-semibold mb-6">Who I Am</h3>
            <div className="space-y-4 text-gray-300">
              <p>
                I'm a passionate Full Stack Developer with over 5 years of experience in creating 
                web applications and digital solutions. I love turning complex problems into simple, 
                beautiful, and intuitive designs.
              </p>
              <p>
                When I'm not coding, you can find me exploring new technologies, contributing to 
                open-source projects, or sharing knowledge with the developer community. I believe 
                in continuous learning and staying up-to-date with the latest industry trends.
              </p>
              <p>
                My approach combines technical expertise with creative problem-solving, ensuring 
                that every project I work on is not only functional but also delivers an exceptional 
                user experience.
              </p>
            </div>

            <div className="mt-8">
              <h4 className="text-xl font-semibold mb-4">What I Do</h4>
              <ul className="space-y-2 text-gray-300" role="list" aria-label="Services I provide">
                <li role="listitem">• Full Stack Web Development</li>
                <li role="listitem">• Mobile App Development</li>
                <li role="listitem">• UI/UX Design</li>
                <li role="listitem">• Database Design & Management</li>
                <li role="listitem">• API Development & Integration</li>
                <li role="listitem">• Performance Optimization</li>
              </ul>
            </div>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 gap-6"
            role="list"
            aria-label="Professional statistics"
          >
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                className="text-center p-6 bg-gray-800/50 rounded-lg backdrop-blur-sm"
                whileHover={{ scale: 1.05, y: -5 }}
                transition={{ duration: 0.3 }}
                role="listitem"
              >
                <stat.icon className="text-3xl text-purple-400 mx-auto mb-3" aria-hidden="true" />
                <div className="text-2xl font-bold gradient-text" aria-label={`${stat.number} ${stat.label}`}>
                  {stat.number}
                </div>
                <div className="text-gray-400 text-sm">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Experience Timeline */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="mt-16"
        >
          <h3 className="text-2xl font-semibold text-center mb-12">My Journey</h3>
          <div className="max-w-4xl mx-auto">
            <div className="space-y-8" role="list" aria-label="Professional experience timeline">
              {[
                {
                  year: '2023 - Present',
                  title: 'Senior Full Stack Developer',
                  company: 'Tech Company',
                  description: 'Leading development of scalable web applications and mentoring junior developers.'
                },
                {
                  year: '2021 - 2023',
                  title: 'Full Stack Developer',
                  company: 'Startup Inc',
                  description: 'Built and maintained multiple web applications using modern technologies.'
                },
                {
                  year: '2019 - 2021',
                  title: 'Frontend Developer',
                  company: 'Digital Agency',
                  description: 'Created responsive and interactive user interfaces for various clients.'
                }
              ].map((experience, index) => (
                <motion.div
                  key={index}
                  className="flex flex-col md:flex-row gap-6 p-6 bg-gray-800/30 rounded-lg backdrop-blur-sm"
                  initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  viewport={{ once: true }}
                  role="listitem"
                >
                  <div className="md:w-1/4">
                    <div className="text-purple-400 font-semibold">{experience.year}</div>
                  </div>
                  <div className="md:w-3/4">
                    <h4 className="text-xl font-semibold mb-2">{experience.title}</h4>
                    <div className="text-gray-400 mb-3">{experience.company}</div>
                    <p className="text-gray-300">{experience.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default About
