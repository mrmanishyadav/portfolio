import React from 'react';
import { User, Code, Palette } from 'lucide-react';

const About = () => {
  return (
    <section className="py-20 bg-gradient-to-br from-gray-900 to-gray-800">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div className="w-80 h-80 mx-auto relative">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full opacity-20 animate-pulse"></div>
              <div className="absolute inset-4 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center">
                <User className="w-32 h-32 text-white" />
              </div>
              <div className="absolute -top-4 -right-4 w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center animate-float">
                <Code className="w-8 h-8 text-white" />
              </div>
              <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-purple-500 rounded-full flex items-center justify-center animate-float-delay">
                <Palette className="w-8 h-8 text-white" />
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <h2 className="text-4xl md:text-5xl font-bold mb-8">
              <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
                About Me
              </span>
            </h2>
            
            <div className="space-y-4 text-lg text-gray-300 leading-relaxed">
              <p>
                I am a passionate web developer currently pursuing Computer Science from 
                <span className="text-blue-400 font-semibold"> Stanford University</span>. 
                I love crafting responsive, animated websites using modern technologies.
              </p>
              
              <p>
                My expertise spans across <span className="text-purple-400 font-semibold">HTML, CSS, JavaScript, React, and TypeScript</span>. 
                I am also exploring 3D web design with Three.js to build immersive digital experiences.
              </p>
              
              <p>
                When I'm not coding, you'll find me experimenting with new design trends, 
                contributing to open-source projects, or sketching ideas for my next creative venture.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-4 mt-8">
              <div className="text-center p-4 bg-gray-800 rounded-lg">
                <div className="text-2xl font-bold text-blue-400">50+</div>
                <div className="text-sm text-gray-400">Projects</div>
              </div>
              <div className="text-center p-4 bg-gray-800 rounded-lg">
                <div className="text-2xl font-bold text-purple-400">3+</div>
                <div className="text-sm text-gray-400">Years</div>
              </div>
              <div className="text-center p-4 bg-gray-800 rounded-lg">
                <div className="text-2xl font-bold text-pink-400">∞</div>
                <div className="text-sm text-gray-400">Ideas</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;