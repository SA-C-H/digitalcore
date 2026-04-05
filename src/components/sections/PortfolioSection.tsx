'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, MessageCircle, Code, ShoppingCart, Monitor } from 'lucide-react';
import Button from '@/components/ui/Button';
import { projects } from '@/data/portfolio';
import { getWhatsAppProjectUrl } from '@/lib/utils';

const PortfolioSection = () => {
  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Commerce': return ShoppingCart;
      case 'Restaurant': return Monitor;
      default: return Code;
    }
  };

  return (
    <section id="portfolio" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-h2 font-bold text-gray-900 mb-4">
            Mes Réalisations
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Découvrez quelques-uns des projets que j'ai réalisés pour des entreprises 
            et organisations au Burkina Faso.
          </p>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-xl transition-all duration-300 group"
            >
              {/* Image Placeholder */}
              <div className="h-48 bg-gradient-to-br from-primary-100 to-secondary-100 flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-colors" />
                {React.createElement(getCategoryIcon(project.category), { className: "w-16 h-16 text-primary-600 relative z-10" })}
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="flex space-x-2">
                    {project.url && (
                      <a
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-10 h-10 bg-white rounded-lg flex items-center justify-center hover:bg-gray-100 transition-colors"
                      >
                        <ExternalLink className="w-5 h-5 text-gray-900" />
                      </a>
                    )}
                    <button
                      onClick={() => window.open(getWhatsAppProjectUrl(project.title), '_blank')}
                      className="w-10 h-10 bg-primary-500 rounded-lg flex items-center justify-center hover:bg-primary-600 transition-colors"
                    >
                      <MessageCircle className="w-5 h-5 text-white" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                {/* Category */}
                <div className="flex items-center mb-3">
                  <div className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center mr-3">
                    {React.createElement(getCategoryIcon(project.category), { className: "w-4 h-4 text-gray-600" })}
                  </div>
                  <span className="text-sm text-gray-500">{project.category}</span>
                </div>

                {/* Title */}
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {project.title}
                </h3>

                {/* Description */}
                <p className="text-gray-600 mb-4 line-clamp-2">
                  {project.description}
                </p>

                {/* Client */}
                <div className="text-sm text-gray-500 mb-4">
                  Client: {project.client}
                </div>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-md"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* CTA */}
                <Button
                  variant="outline"
                  size="sm"
                  className="w-full group"
                  onClick={() => window.open(getWhatsAppProjectUrl(project.title), '_blank')}
                >
                  <MessageCircle className="w-4 h-4 mr-2" />
                  En savoir plus
                </Button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 text-center bg-gradient-to-r from-primary-50 to-secondary-50 rounded-xl p-8 border border-primary-200"
        >
          <h3 className="text-xl font-semibold text-gray-900 mb-4">
            Votre projet pourrait être ici
          </h3>
          <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
            Transformez votre idée en réalité digitale. Contactez-moi pour discuter 
            de votre projet et obtenir une consultation gratuite.
          </p>
          <Button
            variant="primary"
            size="lg"
            onClick={() => window.open(getWhatsAppProjectUrl('Nouveau projet'), '_blank')}
          >
            Démarrer mon projet
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default PortfolioSection;
