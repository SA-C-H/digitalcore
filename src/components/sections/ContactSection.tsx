'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MessageCircle, Phone, Mail, MapPin, Send, Clock } from 'lucide-react';
import Button from '@/components/ui/Button';
import { getWhatsAppUrl } from '@/lib/utils';

const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Create WhatsApp message with form data
    const message = `Bonjour! Je souhaite discuter d'un projet web:\n\n` +
      `Nom: ${formData.name}\n` +
      `Email: ${formData.email}\n` +
      `Téléphone: ${formData.phone}\n` +
      `Service intéressé: ${formData.service}\n` +
      `Message: ${formData.message}`;
    
    window.open(`https://wa.me/226XXXXXXXX?text=${encodeURIComponent(message)}`, '_blank');
  };

  const contactInfo = [
    {
      icon: Phone,
      label: 'Téléphone',
      value: '+226 XX XX XX XX',
      action: 'tel:+226XXXXXXXX'
    },
    {
      icon: MessageCircle,
      label: 'WhatsApp',
      value: 'Disponible 24/7',
      action: getWhatsAppUrl()
    },
    {
      icon: Mail,
      label: 'Email',
      value: 'contact@digitalcore.bf',
      action: 'mailto:contact@digitalcore.bf'
    },
    {
      icon: MapPin,
      label: 'Localisation',
      value: 'Ouagadougou, Burkina Faso',
      action: '#'
    }
  ];

  const services = [
    'Site Vitrine',
    'Site E-commerce',
    'Application Web',
    'Maintenance',
    'Refonte Site',
    'Formation',
    'Autre'
  ];

  return (
    <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8">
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
            Démarrons Votre Projet
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Prêt à transformer votre présence en ligne ? Contactez-moi pour une 
            consultation gratuite et sans engagement.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="bg-white rounded-xl border border-gray-200 p-8">
              <h3 className="text-xl font-semibold text-gray-900 mb-6">
                Envoyez-moi un message
              </h3>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                      Nom complet *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-colors"
                      placeholder="Votre nom"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                      Email *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-colors"
                      placeholder="votre@email.com"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                      Téléphone
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-colors"
                      placeholder="+226 XX XX XX XX"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="service" className="block text-sm font-medium text-gray-700 mb-2">
                      Service intéressé
                    </label>
                    <select
                      id="service"
                      name="service"
                      value={formData.service}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-colors"
                    >
                      <option value="">Choisir un service</option>
                      {services.map((service) => (
                        <option key={service} value={service}>
                          {service}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={4}
                    value={formData.message}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-colors resize-none"
                    placeholder="Décrivez votre projet..."
                  />
                </div>

                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  className="w-full group"
                >
                  <Send className="w-5 h-5 mr-2" />
                  Envoyer via WhatsApp
                </Button>
              </form>
            </div>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            {/* Quick Contact */}
            <div className="bg-white rounded-xl border border-gray-200 p-8">
              <h3 className="text-xl font-semibold text-gray-900 mb-6">
                Contact Rapide
              </h3>
              
              <div className="space-y-4">
                {contactInfo.map((info, index) => (
                  <a
                    key={info.label}
                    href={info.action}
                    className="flex items-center p-4 rounded-lg border border-gray-200 hover:border-primary-200 hover:bg-primary-50 transition-all duration-300 group"
                  >
                    <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mr-4 group-hover:bg-primary-200 transition-colors">
                      <info.icon className="w-6 h-6 text-primary-600" />
                    </div>
                    <div>
                      <div className="font-medium text-gray-900">{info.label}</div>
                      <div className="text-sm text-gray-600">{info.value}</div>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            {/* Response Time */}
            <div className="bg-gradient-to-r from-primary-50 to-secondary-50 rounded-xl p-6 border border-primary-200">
              <div className="flex items-center mb-4">
                <Clock className="w-6 h-6 text-primary-600 mr-3" />
                <h4 className="text-lg font-semibold text-gray-900">
                  Temps de réponse
                </h4>
              </div>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>• WhatsApp: Moins de 2 heures</li>
                <li>• Email: Moins de 24 heures</li>
                <li>• Appels: Lun-Ven 9h-18h</li>
              </ul>
            </div>

            {/* Direct WhatsApp */}
            <div className="bg-green-50 rounded-xl p-6 border border-green-200">
              <h4 className="text-lg font-semibold text-gray-900 mb-4">
                Préférez WhatsApp ?
              </h4>
              <p className="text-gray-600 mb-4">
                C'est le moyen le plus rapide pour discuter de votre projet. 
                Je réponds généralement en moins de 2 heures.
              </p>
              <Button
                variant="primary"
                className="w-full bg-green-500 hover:bg-green-600"
                onClick={() => window.open(getWhatsAppUrl(), '_blank')}
              >
                <MessageCircle className="w-5 h-5 mr-2" />
                Ouvrir WhatsApp
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
