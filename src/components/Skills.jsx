import React from 'react'
import { motion } from 'framer-motion'
import { FiCode, FiDatabase, FiSmartphone, FiTool, FiServer, FiCloud } from 'react-icons/fi'

const Skills = () => {
  const skillCategories = [
    {
      title: 'Frontend Development',
      icon: FiCode,
      skills: [
        { name: 'React', level: 90 },
        { name: 'JavaScript', level: 85 },
        { name: 'TypeScript', level: 80 },
        { name: 'HTML/CSS', level: 95 },
        { name: 'Vue.js', level: 75 }
      ]
    },
    {
      title: 'Backend Development',
      icon: FiServer,
      skills: [
        { name: 'Node.js', level: 85 },
        { name: 'Python', level: 80 },
        { name: 'Express.js', level: 85 },
        { name: 'Django', level: 75 },
        { name: 'REST APIs', level: 90 }
      ]
    },
    {
      title: 'Database & Cloud',
      icon: FiDatabase,
      skills: [
        { name: 'MongoDB', level: 80 },
        { name: 'PostgreSQL', level: 75 },
        { name: 'AWS', level: 70 },
        { name: 'Docker', level: 75 },
        { name: 'Redis', level: 70 }
      ]
    },
    {
      title: 'Mobile Development',
      icon: FiSmartphone,
      skills: [
        { name: 'React Native', level: 75 },
        { name: 'Flutter', level: 70 },
        { name: 'iOS Development', level: 65 },
        { name: 'Android Development', level: 65 }
      ]
    },
    {
      title: 'Design & Tools',
      icon: FiTool,
      skills: [
        { name: 'Figma', level: 80 },
        { name: 'Adobe XD', level: 75 },
        { name: 'Photoshop', level: 70 },
        { name: 'Git', level: 90 },
        { name: 'VS Code', level: 95 }
      ]
    },
    {
      title: 'DevOps & Cloud',
      icon: FiCloud,
      skills: [
        { name: 'CI/CD', level: 75 },
        { name: 'Kubernetes', level: 65 },
        { name: 'Terraform', level: 60 },
        { name: 'Monitoring', level: 70 }
      ]
    }
  ]

  return (
    <section id="skills" className="section" aria-labelledby="skills-title">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 id="skills-title" className="text-4xl md:text-5xl font-bold mb-4">
            My <span className="gradient-text">Skills</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            A comprehensive overview of my technical expertise and the tools I use to bring ideas to life.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8" role="list" aria-label="Skill categories">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={categoryIndex}
              className="bg-gray-800/30 rounded-lg p-6 backdrop-blur-sm"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: categoryIndex * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.02, y: -5 }}
              role="listitem"
            >
              <div className="flex items-center mb-6">
                <category.icon className="text-2xl text-purple-400 mr-3" aria-hidden="true" />
                <h3 className="text-xl font-semibold">{category.title}</h3>
              </div>
              
              <div className="space-y-4" role="list" aria-label={`${category.title} skills`}>
                {category.skills.map((skill, skillIndex) => (
                  <motion.div
                    key={skillIndex}
                    className="space-y-2"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: (categoryIndex * 0.1) + (skillIndex * 0.05) }}
                    viewport={{ once: true }}
                    role="listitem"
                  >
                    <div className="flex justify-between items-center">
                      <span className="text-gray-300 text-sm">{skill.name}</span>
                      <span className="text-purple-400 text-sm font-medium" aria-label={`${skill.name} proficiency: ${skill.level} percent`}>
                        {skill.level}%
                      </span>
                    </div>
                    <div className="w-full bg-gray-700 rounded-full h-2" role="progressbar" aria-valuenow={skill.level} aria-valuemin="0" aria-valuemax="100" aria-label={`${skill.name} skill level`}>
                      <motion.div
                        className="bg-gradient-to-r from-purple-500 to-blue-500 h-2 rounded-full"
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        transition={{ duration: 1, delay: (categoryIndex * 0.1) + (skillIndex * 0.05) + 0.3 }}
                        viewport={{ once: true }}
                        aria-hidden="true"
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Additional Skills */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-16"
        >
          <h3 className="text-2xl font-semibold text-center mb-8">Other Skills & Technologies</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4" role="list" aria-label="Additional skills and technologies">
            {[
              'GraphQL', 'Webpack', 'Babel', 'Jest', 'Cypress', 'Sass',
              'Tailwind CSS', 'Bootstrap', 'Material-UI', 'Ant Design',
              'Firebase', 'Supabase', 'Vercel', 'Netlify', 'Heroku',
              'Linux', 'MacOS', 'Windows', 'Agile', 'Scrum', 'Jira',
              'Slack', 'Discord', 'Zoom', 'Notion', 'Trello'
            ].map((skill, index) => (
              <motion.div
                key={index}
                className="bg-gray-800/50 rounded-lg p-3 text-center backdrop-blur-sm"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: index * 0.02 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05, y: -2 }}
                role="listitem"
              >
                <span className="text-gray-300 text-sm">{skill}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Skills
