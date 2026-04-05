'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, MessageCircle, Star } from 'lucide-react';
import * as LucideIcons from 'lucide-react';
import Button from '@/components/ui/Button';
import { services } from '@/data/services';
import { getWhatsAppServiceUrl } from '@/lib/utils';
import { cn } from '@/lib/utils';

const ServicesSection = () => {
  return (
    <section id="services" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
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
            Mes Services
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Des solutions digitales complètes adaptées aux besoins des entreprises burkinabè, 
            avec un focus sur la performance et l'expérience utilisateur.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={cn(
                "bg-white rounded-xl border border-gray-200 p-8 hover:shadow-xl transition-all duration-300 relative",
                service.popular && "ring-2 ring-primary-500 ring-offset-4"
              )}
            >
              {/* Popular Badge */}
              {service.popular && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                  <div className="bg-primary-500 text-white px-4 py-1 rounded-full text-sm font-medium flex items-center">
                    <Star className="w-4 h-4 mr-1" />
                    Plus populaire
                  </div>
                </div>
              )}

              {/* Icon */}
              <div className="w-14 h-14 bg-primary-100 rounded-lg flex items-center justify-center mb-6">
                {(LucideIcons as any)[service.icon] && 
                  React.createElement((LucideIcons as any)[service.icon], { className: "w-7 h-7 text-primary-600" })
                }
              </div>

              {/* Content */}
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                {service.title}
              </h3>
              <p className="text-gray-600 mb-6">
                {service.description}
              </p>

              {/* Features */}
              <ul className="space-y-3 mb-6">
                {service.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-start">
                    <CheckCircle className="w-5 h-5 text-success-500 mr-3 flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-gray-600">{feature}</span>
                  </li>
                ))}
              </ul>

              {/* Price */}
              <div className="mb-6">
                <div className="text-2xl font-bold text-gray-900">
                  {service.price}
                </div>
              </div>

              {/* CTA */}
              <Button
                variant="primary"
                className="w-full group"
                onClick={() => window.open(getWhatsAppServiceUrl(service.title), '_blank')}
              >
                <MessageCircle className="w-4 h-4 mr-2" />
                Discuter de ce service
              </Button>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 text-center bg-white rounded-xl p-8 border border-gray-200"
        >
          <h3 className="text-xl font-semibold text-gray-900 mb-4">
            Besoin d'une solution sur mesure ?
          </h3>
          <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
            Chaque projet est unique. Contactez-moi pour discuter de vos besoins spécifiques 
            et obtenir un devis personnalisé.
          </p>
          <Button
            variant="secondary"
            size="lg"
            onClick={() => window.open(getWhatsAppServiceUrl('Solution sur mesure'), '_blank')}
          >
            Obtenir un devis personnalisé
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default ServicesSection;
