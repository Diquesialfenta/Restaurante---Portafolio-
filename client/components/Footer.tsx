import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Clock, Instagram, Facebook, Twitter } from 'lucide-react';
import { motion } from 'framer-motion';

export function Footer() {
  const fadeInUp = {
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-50px" },
    transition: { duration: 0.6 }
  };

  const staggerContainer = {
    whileInView: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const socialIcons = [
    { icon: Instagram, href: "#", label: "Instagram" },
    { icon: Facebook, href: "#", label: "Facebook" },
    { icon: Twitter, href: "#", label: "Twitter" }
  ];

  const quickLinks = [
    { to: "/", label: "Inicio" },
    { to: "/menu", label: "Nuestro Menú" },
    { to: "/reservar", label: "Reservar Mesa" },
    { to: "/resenas", label: "Reseñas" },
    { to: "/ubicacion", label: "Ubicación" }
  ];

  const contactInfo = [
    {
      icon: MapPin,
      text: "Calle de la Gastronomía, 123\n28001 Madrid, España"
    },
    {
      icon: Phone,
      text: "+34 123 456 789"
    },
    {
      icon: Mail,
      text: "info@gastrolink.es"
    }
  ];

  return (
    <footer className="bg-restaurant-900 text-white">
      <motion.div 
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12"
        initial="initial"
        whileInView="whileInView"
        viewport={{ once: true, margin: "-100px" }}
        variants={staggerContainer}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand & Description */}
          <motion.div className="lg:col-span-1" variants={fadeInUp}>
            <motion.div 
              className="flex items-center space-x-2 mb-4"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.2 }}
            >
              <motion.div 
                className="w-8 h-8 bg-gradient-to-br from-restaurant-500 to-warm-500 rounded-full flex items-center justify-center"
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.6 }}
              >
                <span className="text-white font-bold text-sm">GL</span>
              </motion.div>
              <span className="text-xl font-bold">GastroLink</span>
            </motion.div>
            <motion.p 
              className="text-gray-300 text-sm leading-relaxed mb-4"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.6 }}
            >
              Cocina fusión moderna donde cada plato cuenta una historia. 
              Sabores únicos que fusionan tradiciones culinarias del mundo.
            </motion.p>
            <div className="flex space-x-4">
              {socialIcons.map((social, index) => (
                <motion.a 
                  key={social.label}
                  href={social.href} 
                  className="text-gray-400 hover:text-white transition-colors"
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  whileHover={{ scale: 1.2, rotate: 5 }}
                  whileTap={{ scale: 0.9 }}
                  transition={{ 
                    delay: index * 0.1 + 0.3,
                    duration: 0.3
                  }}
                  aria-label={social.label}
                >
                  <social.icon size={20} />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div variants={fadeInUp}>
            <h3 className="font-semibold text-lg mb-4">Enlaces Rápidos</h3>
            <ul className="space-y-2">
              {quickLinks.map((link, index) => (
                <motion.li 
                  key={link.to}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 + 0.2, duration: 0.4 }}
                >
                  <motion.div
                    whileHover={{ x: 5 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Link 
                      to={link.to} 
                      className="text-gray-300 hover:text-white transition-colors text-sm block py-1"
                    >
                      {link.label}
                    </Link>
                  </motion.div>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div variants={fadeInUp}>
            <h3 className="font-semibold text-lg mb-4">Contacto</h3>
            <ul className="space-y-3">
              {contactInfo.map((info, index) => (
                <motion.li 
                  key={index}
                  className="flex items-start space-x-2"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  whileHover={{ scale: 1.02 }}
                  transition={{ delay: index * 0.1 + 0.2, duration: 0.4 }}
                >
                  <motion.div
                    whileHover={{ rotate: 5, scale: 1.1 }}
                    transition={{ duration: 0.2 }}
                  >
                    <info.icon size={16} className="text-restaurant-400 mt-0.5 flex-shrink-0" />
                  </motion.div>
                  <span className="text-gray-300 text-sm whitespace-pre-line">
                    {info.text}
                  </span>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Hours */}
          <motion.div variants={fadeInUp}>
            <h3 className="font-semibold text-lg mb-4">Horarios</h3>
            <div className="space-y-2">
              {[
                { days: "Lunes - Jueves", hours: "12:00 - 23:30" },
                { days: "Viernes - Sábado", hours: "12:00 - 00:30" },
                { days: "Domingo", hours: "12:00 - 23:00" }
              ].map((schedule, index) => (
                <motion.div 
                  key={index}
                  className={index === 0 ? "flex items-center space-x-2" : "text-sm ml-6"}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  whileHover={{ x: -5 }}
                  transition={{ delay: index * 0.1 + 0.2, duration: 0.4 }}
                >
                  {index === 0 && (
                    <motion.div
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.6 }}
                    >
                      <Clock size={16} className="text-restaurant-400 flex-shrink-0" />
                    </motion.div>
                  )}
                  <div className={index === 0 ? "text-sm" : ""}>
                    <div className="text-white font-medium">{schedule.days}</div>
                    <div className="text-gray-300">{schedule.hours}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <motion.div 
          className="border-t border-restaurant-800 mt-8 pt-8 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ delay: 0.5, duration: 0.6 }}
        >
          <motion.p 
            className="text-gray-400 text-sm"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.7, duration: 0.4 }}
          >
            © 2024 GastroLink. Todos los derechos reservados. | 
            <motion.span
              whileHover={{ color: "#ffffff" }}
              transition={{ duration: 0.2 }}
            >
              <Link to="/privacidad" className="hover:text-white transition-colors ml-1">
                Política de Privacidad
              </Link>
            </motion.span> | 
            <motion.span
              whileHover={{ color: "#ffffff" }}
              transition={{ duration: 0.2 }}
            >
              <Link to="/terminos" className="hover:text-white transition-colors ml-1">
                Términos de Servicio
              </Link>
            </motion.span>
          </motion.p>
        </motion.div>
      </motion.div>
    </footer>
  );
}
