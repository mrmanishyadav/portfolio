import React from 'react';
import { Briefcase, Calendar, MapPin, Award, TrendingUp, Users } from 'lucide-react';

const Experience = () => {
  const experiences = [
    {
      title: 'Web Development Intern',
      company: 'Tech Solutions Pvt Ltd',
      location: 'Remote',
      period: 'Jun 2024 - Aug 2024',
      type: 'Internship',
      description: 'Worked on frontend development using React.js and contributed to multiple client projects. Gained hands-on experience in agile development and team collaboration.',
      achievements: [
        'Developed 3 responsive web applications using React.js and Tailwind CSS',
        'Improved website loading speed by 30% through code optimization',
        'Collaborated with senior developers and learned industry best practices',
        'Received positive feedback from mentors for quick learning and dedication'
      ],
      tech: ['React', 'JavaScript', 'Tailwind CSS', 'Git', 'Figma'],
      image: 'https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg?auto=compress&cs=tinysrgb&w=600'
    },
    {
      title: 'Frontend Developer',
      company: 'StartUp Incubator',
      location: 'Hybrid',
      period: 'Jan 2024 - May 2024',
      type: 'Part-time',
      description: 'Part-time role while studying, focused on building user interfaces and improving user experience for startup projects.',
      achievements: [
        'Built 5+ landing pages with modern design and animations',
        'Implemented responsive design ensuring mobile-first approach',
        'Worked closely with UI/UX designers to create pixel-perfect interfaces',
        'Learned project management tools like Jira and Slack'
      ],
      tech: ['React', 'CSS3', 'JavaScript', 'Bootstrap', 'Git'],
      image: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=600'
    },
    {
      title: 'Web Development Trainee',
      company: 'Coding Bootcamp',
      location: 'Remote',
      period: 'Sep 2023 - Dec 2023',
      type: 'Training',
      description: 'Intensive 4-month training program covering full-stack web development. Built multiple projects and learned industry-standard practices.',
      achievements: [
        'Completed 10+ hands-on projects including e-commerce and social media apps',
        'Learned full-stack development from basics to advanced concepts',
        'Participated in hackathons and coding challenges',
        'Achieved 95% score in final assessment'
      ],
      tech: ['HTML', 'CSS', 'JavaScript', 'React', 'Node.js', 'MongoDB'],
      image: 'https://images.pexels.com/photos/3861958/pexels-photo-3861958.jpeg?auto=compress&cs=tinysrgb&w=600'
    },
    {
      title: 'Technical Content Writer',
      company: 'Tech Blog Platform',
      location: 'Remote',
      period: 'Jun 2023 - Aug 2023',
      type: 'Freelance',
      description: 'Created technical articles and tutorials on web development topics. Helped beginners understand complex programming concepts through simple explanations.',
      achievements: [
        'Wrote 20+ technical articles on JavaScript, React, and web development',
        'Articles received 10,000+ views and positive feedback from readers',
        'Improved technical writing and communication skills',
        'Built personal brand in the developer community'
      ],
      tech: ['Technical Writing', 'JavaScript', 'React', 'Web Development', 'SEO'],
      image: 'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=600'
    }
  ];

  const stats = [
    { label: 'Months of Experience', value: '12+', icon: Calendar },
    { label: 'Projects Completed', value: '15+', icon: Briefcase },
    { label: 'Certifications', value: '8+', icon: Award },
    { label: 'CGPA', value: '8.5/10', icon: Users }
  ];

  return (
    <div className="min-h-screen pt-20 pb-16">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
              Experience & Training
            </span>
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            My journey as a Computer Science student - internships, training, and hands-on experience
          </p>
        </div>

        {/* Stats */}
        <div className="grid md:grid-cols-4 gap-6 mb-20">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div key={index} className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 text-center border border-gray-700/50">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <div className="text-3xl font-bold text-white mb-2">{stat.value}</div>
                <div className="text-gray-400 text-sm">{stat.label}</div>
              </div>
            );
          })}
        </div>

        {/* Experience Timeline */}
        <div className="space-y-12">
          {experiences.map((exp, index) => (
            <div key={index} className="relative">
              {/* Timeline Line */}
              {index !== experiences.length - 1 && (
                <div className="absolute left-6 top-20 w-0.5 h-full bg-gradient-to-b from-blue-500 to-purple-600 opacity-30"></div>
              )}
              
              <div className="flex flex-col lg:flex-row gap-8">
                {/* Timeline Dot & Image */}
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center mb-4">
                    <Briefcase className="w-6 h-6 text-white" />
                  </div>
                  <img 
                    src={exp.image} 
                    alt={exp.company}
                    className="w-32 h-32 object-cover rounded-xl"
                  />
                </div>

                {/* Content */}
                <div className="flex-1 bg-gray-800/50 backdrop-blur-sm rounded-2xl p-8 border border-gray-700/50">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                    <div>
                      <h3 className="text-2xl font-bold text-white mb-1">{exp.title}</h3>
                      <p className="text-blue-400 font-semibold text-lg">{exp.company}</p>
                    </div>
                    <div className="flex flex-col md:items-end mt-2 md:mt-0">
                      <div className="flex items-center text-gray-400 mb-1">
                        <Calendar className="w-4 h-4 mr-2" />
                        {exp.period}
                      </div>
                      <div className="flex items-center text-gray-400 mb-1">
                        <MapPin className="w-4 h-4 mr-2" />
                        {exp.location}
                      </div>
                      <span className="bg-green-600 text-white px-3 py-1 rounded-full text-sm">
                        {exp.type}
                      </span>
                    </div>
                  </div>

                  <p className="text-gray-300 mb-6 leading-relaxed">{exp.description}</p>

                  {/* Achievements */}
                  <div className="mb-6">
                    <h4 className="text-lg font-semibold text-white mb-3 flex items-center">
                      <TrendingUp className="w-5 h-5 mr-2 text-green-400" />
                      Key Achievements
                    </h4>
                    <ul className="space-y-2">
                      {exp.achievements.map((achievement, achIndex) => (
                        <li key={achIndex} className="flex items-start text-gray-300">
                          <div className="w-2 h-2 bg-blue-400 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                          {achievement}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Technologies */}
                  <div>
                    <h4 className="text-lg font-semibold text-white mb-3">Technologies Used</h4>
                    <div className="flex flex-wrap gap-2">
                      {exp.tech.map((tech, techIndex) => (
                        <span
                          key={techIndex}
                          className="bg-gray-700 text-gray-300 px-3 py-1 rounded-full text-sm"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="mt-20 text-center">
          <div className="bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-2xl p-8 backdrop-blur-sm border border-blue-500/30">
            <h3 className="text-2xl font-bold text-white mb-4">Ready to Start My Career Journey</h3>
            <p className="text-gray-300 mb-6">
              I'm actively seeking internship and full-time opportunities to apply my skills and grow as a developer.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-8 py-3 rounded-full font-semibold hover:scale-105 transition-transform">
                Download Resume
              </button>
              <button className="border-2 border-gray-600 text-gray-300 px-8 py-3 rounded-full font-semibold hover:border-blue-500 hover:text-white transition-colors">
                Let's Connect
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Experience;