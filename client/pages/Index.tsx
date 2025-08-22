import { Link } from 'react-router-dom';
import { Star, MapPin, Clock, Phone, ArrowRight, ChefHat, Users, Heart, Code, Palette, Zap, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { motion } from 'framer-motion';

export default function Index() {
  const featuredDishes = [
    {
      id: 1,
      name: "Risotto de Trufa Negra",
      description: "Cremoso risotto con trufa negra fresca, parmesano envejecido y aceite de trufa",
      price: "28€",
      image: "https://images.unsplash.com/photo-1476124369491-e7addf5db371?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
      category: "Platos Principales"
    },
    {
      id: 2,
      name: "Salmón Teriyaki Fusion",
      description: "Salmón noruego glaseado con teriyaki, puré de wasabi y vegetales asiáticos",
      price: "24€",
      image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
      category: "Pescados"
    },
    {
      id: 3,
      name: "Taco de Pulpo",
      description: "Pulpo a la parrilla con salsa chimichurri, aguacate y cebolla morada",
      price: "16€",
      image: "https://images.unsplash.com/photo-1565299507177-b0ac66763828?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
      category: "Entradas"
    }
  ];

  const testimonials = [
    {
      id: 1,
      name: "María González",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612e9a7?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80",
      rating: 5,
      comment: "Una experiencia gastronómica increíble. Los sabores son únicos y el servicio excepcional. ¡Volveremos pronto!",
      date: "Hace 2 días"
    },
    {
      id: 2,
      name: "Carlos Ruiz",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80",
      rating: 5,
      comment: "El mejor restaurante de fusión de Madrid. Cada plato es una obra de arte. Reserva obligatoria.",
      date: "Hace 1 semana"
    },
    {
      id: 3,
      name: "Ana Martín",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80",
      rating: 5,
      comment: "Ambiente perfecto para una cena romántica. La comida superó todas nuestras expectativas.",
      date: "Hace 2 semanas"
    }
  ];

  // Animation variants
  const fadeInUp = {
    initial: { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  };

  const staggerContainer = {
    animate: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const scaleOnHover = {
    whileHover: { scale: 1.05 },
    whileTap: { scale: 0.95 }
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[80vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 to-black/60 z-10"></div>
        <motion.div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')"
          }}
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
        ></motion.div>
        
        <motion.div 
          className="relative z-20 text-center text-white max-w-4xl mx-auto px-4"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          <motion.h1 
            className="text-5xl md:text-7xl font-bold mb-6 leading-tight"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Cocina <span className="text-warm-400">Fusión</span>
            <br />que Conecta Sabores
          </motion.h1>
          <motion.p 
            className="text-xl md:text-2xl mb-8 text-gray-200 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            Reserva tu mesa en segundos. Descubre nuestro menú fusión, explora reseñas de clientes y confirma tu reserva online o por WhatsApp.
          </motion.p>
          <motion.div 
            className="flex flex-col sm:flex-row gap-4 justify-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            <motion.div {...scaleOnHover}>
              <Button asChild size="lg" className="bg-restaurant-600 hover:bg-restaurant-700 text-lg px-8 py-6 shadow-xl">
                <Link to="/reservar">
                  Reservar Mesa Ahora
                  <ArrowRight className="ml-2" size={20} />
                </Link>
              </Button>
            </motion.div>
            <motion.div {...scaleOnHover}>
              <Button asChild variant="outline" size="lg" className="text-lg px-8 py-6 border-2 border-white bg-white/10 text-white hover:bg-white hover:text-restaurant-900 shadow-xl backdrop-blur-sm font-semibold">
                <Link to="/menu">Ver Menú Completo</Link>
              </Button>
            </motion.div>
          </motion.div>
        </motion.div>
      </section>

      {/* Features Section */}
      <motion.section
        className="py-16 bg-gray-50"
        initial="initial"
        whileInView="animate"
        viewport={{ once: true, margin: "-100px" }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div className="text-center mb-12" variants={fadeInUp}>
            <h2 className="text-3xl md:text-4xl font-bold text-restaurant-900 mb-4">
              ¿Por qué elegir GastroLink?
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Una experiencia gastronómica única que combina tradición, innovación y servicio excepcional
            </p>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: ChefHat,
                title: "Cocina de Autor",
                description: "Platos únicos creados por nuestro chef con ingredientes frescos y de temporada"
              },
              {
                icon: Users,
                title: "Servicio Premium",
                description: "Atención personalizada y ambiente acogedor para una experiencia memorable"
              },
              {
                icon: Heart,
                title: "Pasión por la Fusión",
                description: "Combinamos sabores del mundo para crear experiencias culinarias únicas"
              }
            ].map((feature, index) => (
              <motion.div
                key={index}
                className="text-center group cursor-pointer"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: 0.2 }}
                whileHover={{
                  y: -10,
                  scale: 1.05,
                  transition: { duration: 0.3, type: "spring", stiffness: 400 }
                }}
                onHoverStart={() => {}}
                onHoverEnd={() => {}}
              >
                <motion.div
                  className="w-16 h-16 bg-restaurant-100 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-restaurant-200 transition-colors"
                  initial={{ scale: 0, rotate: -180 }}
                  whileInView={{ scale: 1, rotate: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.4, type: "spring", stiffness: 200 }}
                  whileHover={{
                    scale: 1.2,
                    rotate: 15,
                    backgroundColor: "hsl(var(--restaurant-200))",
                    transition: { duration: 0.3, type: "spring", stiffness: 300 }
                  }}
                >
                  <feature.icon className="text-restaurant-600" size={32} />
                </motion.div>
                <h3 className="text-xl font-semibold text-restaurant-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Featured Menu Section */}
      <motion.section 
        className="py-16"
        initial="initial"
        whileInView="animate"
        viewport={{ once: true, margin: "-100px" }}
        variants={staggerContainer}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div className="text-center mb-12" variants={fadeInUp}>
            <h2 className="text-3xl md:text-4xl font-bold text-restaurant-900 mb-4">
              Nuestros Platos Estrella
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Una selección de nuestros platos más populares que definen la esencia de GastroLink
            </p>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredDishes.map((dish, index) => (
              <motion.div
                key={dish.id}
                variants={fadeInUp}
                whileHover={{ y: -10 }}
                transition={{ duration: 0.3 }}
              >
                <Card className="group overflow-hidden hover:shadow-2xl transition-shadow duration-300">
                  <div className="relative overflow-hidden h-48">
                    <motion.img
                      src={dish.image}
                      alt={dish.name}
                      className="w-full h-full object-cover"
                      whileHover={{ scale: 1.1 }}
                      transition={{ duration: 0.4 }}
                    />
                    <motion.div 
                      className="absolute top-4 left-4"
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 + 0.3 }}
                    >
                      <span className="bg-restaurant-600 text-white px-2 py-1 rounded-full text-xs font-medium">
                        {dish.category}
                      </span>
                    </motion.div>
                    <motion.div 
                      className="absolute top-4 right-4"
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 + 0.4 }}
                    >
                      <span className="bg-black/80 text-white px-3 py-1 rounded-full text-sm font-bold backdrop-blur-sm">
                        {dish.price}
                      </span>
                    </motion.div>
                  </div>
                  <CardContent className="p-6">
                    <motion.h3 
                      className="text-xl font-semibold text-restaurant-900 mb-2"
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      transition={{ delay: index * 0.1 + 0.5 }}
                    >
                      {dish.name}
                    </motion.h3>
                    <motion.p 
                      className="text-gray-600 text-sm"
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      transition={{ delay: index * 0.1 + 0.6 }}
                    >
                      {dish.description}
                    </motion.p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
          
          <motion.div 
            className="text-center mt-8"
            variants={fadeInUp}
          >
            <motion.div {...scaleOnHover}>
              <Button asChild size="lg" variant="outline" className="border-2 border-restaurant-600 bg-white text-restaurant-600 hover:bg-restaurant-600 hover:text-white shadow-lg font-semibold">
                <Link to="/menu">
                  Ver Menú Completo
                  <ArrowRight className="ml-2" size={16} />
                </Link>
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </motion.section>

      {/* Testimonials Section */}
      <motion.section 
        className="py-16 bg-restaurant-50"
        initial="initial"
        whileInView="animate"
        viewport={{ once: true, margin: "-100px" }}
        variants={staggerContainer}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div className="text-center mb-12" variants={fadeInUp}>
            <h2 className="text-3xl md:text-4xl font-bold text-restaurant-900 mb-4">
              Lo que dicen nuestros clientes
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Más de 500 reseñas de 5 estrellas nos avalan como el mejor restaurante de fusión
            </p>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.id}
                variants={fadeInUp}
                whileHover={{ y: -5, scale: 1.02 }}
                transition={{ duration: 0.3 }}
              >
                <Card className="bg-white shadow-lg hover:shadow-xl transition-shadow duration-300">
                  <CardContent className="p-6">
                    <motion.div 
                      className="flex items-center mb-4"
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      transition={{ delay: index * 0.1 + 0.3 }}
                    >
                      <div className="flex text-yellow-400">
                        {[...Array(testimonial.rating)].map((_, i) => (
                          <motion.div
                            key={i}
                            initial={{ opacity: 0, scale: 0 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ delay: index * 0.1 + 0.4 + i * 0.1 }}
                          >
                            <Star size={16} fill="currentColor" />
                          </motion.div>
                        ))}
                      </div>
                      <span className="ml-2 text-sm text-gray-500">{testimonial.date}</span>
                    </motion.div>
                    <motion.p
                      className="text-gray-700 mb-4"
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      transition={{ delay: index * 0.1 + 0.5 }}
                    >
                      "{testimonial.comment}"
                    </motion.p>
                    <motion.div
                      className="flex items-center space-x-3"
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      transition={{ delay: index * 0.1 + 0.6 }}
                    >
                      <motion.img
                        src={testimonial.avatar}
                        alt={testimonial.name}
                        className="w-12 h-12 rounded-full object-cover border-2 border-restaurant-200"
                        whileHover={{ scale: 1.1 }}
                        transition={{ duration: 0.3 }}
                      />
                      <div>
                        <div className="font-semibold text-restaurant-900">
                          {testimonial.name}
                        </div>
                        <div className="text-sm text-gray-500">
                          Cliente verificado
                        </div>
                      </div>
                    </motion.div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
          
          <motion.div 
            className="text-center mt-8"
            variants={fadeInUp}
          >
            <motion.div {...scaleOnHover}>
              <Button asChild size="lg" variant="outline" className="border-2 border-restaurant-600 bg-white text-restaurant-600 hover:bg-restaurant-600 hover:text-white shadow-lg font-semibold">
                <Link to="/resenas">
                  Ver Todas las Reseñas
                  <ArrowRight className="ml-2" size={16} />
                </Link>
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </motion.section>

      {/* Location & Contact Section */}
      <motion.section 
        className="py-16"
        initial="initial"
        whileInView="animate"
        viewport={{ once: true, margin: "-100px" }}
        variants={staggerContainer}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div variants={fadeInUp}>
              <h2 className="text-3xl md:text-4xl font-bold text-restaurant-900 mb-6">
                Visítanos en el corazón de Madrid
              </h2>
              <p className="text-lg text-gray-600 mb-8">
                Ubicados en una de las zonas más vibrantes de la ciudad, te esperamos para vivir una experiencia gastronómica única.
              </p>
              
              <div className="space-y-4">
                {[
                  { icon: MapPin, text: "Calle de la Gastronomía, 123 - 28001 Madrid" },
                  { icon: Phone, text: "+34 123 456 789" },
                  { icon: Clock, text: "Lun-Jue: 12:00-23:30 | Vie-Sáb: 12:00-00:30" }
                ].map((item, index) => (
                  <motion.div 
                    key={index}
                    className="flex items-center space-x-3"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 + 0.3 }}
                  >
                    <item.icon className="text-restaurant-600" size={20} />
                    <span className="text-gray-700">{item.text}</span>
                  </motion.div>
                ))}
              </div>
              
              <motion.div 
                className="mt-8 flex flex-col sm:flex-row gap-4"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
              >
                <motion.div {...scaleOnHover}>
                  <Button asChild size="lg" className="bg-restaurant-600 hover:bg-restaurant-700 shadow-lg">
                    <Link to="/reservar">Reservar Mesa</Link>
                  </Button>
                </motion.div>
                <motion.div {...scaleOnHover}>
                  <Button asChild size="lg" variant="outline" className="border-2 border-restaurant-600 bg-white text-restaurant-600 hover:bg-restaurant-600 hover:text-white shadow-lg font-semibold">
                    <Link to="/ubicacion">Ver Mapa</Link>
                  </Button>
                </motion.div>
              </motion.div>
            </motion.div>
            
            <motion.div 
              className="relative"
              variants={fadeInUp}
            >
              <motion.div 
                className="aspect-square rounded-lg overflow-hidden shadow-lg"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
              >
                <img
                  src="https://images.pexels.com/photos/33494510/pexels-photo-33494510.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="Interior elegante del restaurante GastroLink con ambiente sofisticado"
                  className="w-full h-full object-cover"
                />
              </motion.div>
              <motion.div 
                className="absolute -bottom-6 -left-6 bg-white p-4 rounded-lg shadow-xl"
                initial={{ opacity: 0, scale: 0.8, x: -20, y: 20 }}
                whileInView={{ opacity: 1, scale: 1, x: 0, y: 0 }}
                transition={{ delay: 0.8, type: "spring", stiffness: 200 }}
                whileHover={{ scale: 1.05 }}
              >
                <div className="flex items-center space-x-2">
                  <div className="flex text-yellow-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={16} fill="currentColor" />
                    ))}
                  </div>
                  <span className="font-semibold text-restaurant-900">4.9/5</span>
                </div>
                <p className="text-sm text-gray-600">+500 reseñas</p>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* Sección de Portafolio Personal */}
      <motion.section
        className="py-16 bg-gradient-to-br from-slate-900 via-gray-900 to-slate-800 text-white relative overflow-hidden"
        initial="initial"
        whileInView="animate"
        viewport={{ once: true, margin: "-100px" }}
        variants={staggerContainer}
      >
        {/* Elementos decorativos de fondo */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-20 h-20 border border-white/20 rounded-full"></div>
          <div className="absolute bottom-10 right-10 w-32 h-32 border border-white/10 rounded-full"></div>
          <div className="absolute top-1/2 left-1/4 w-2 h-2 bg-white/30 rounded-full"></div>
          <div className="absolute top-1/3 right-1/3 w-1 h-1 bg-white/40 rounded-full"></div>
        </div>

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-12">
            <motion.div
              className="inline-flex items-center px-4 py-2 bg-blue-500/20 rounded-full border border-blue-400/30 mb-6"
              variants={fadeInUp}
            >
              <Sparkles className="mr-2 text-blue-400" size={16} />
              <span className="text-sm font-medium text-blue-200">Desarrollado con pasión</span>
            </motion.div>

            <motion.h2
              className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-white via-blue-100 to-white bg-clip-text text-transparent"
              variants={fadeInUp}
            >
              ¿Te gusta este diseño?
            </motion.h2>
            <motion.p
              className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto"
              variants={fadeInUp}
            >
              Si necesitas una página web moderna, elegante y funcional como esta para tu negocio,
              ¡estoy aquí para ayudarte a hacerla realidad!
            </motion.p>
          </div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12"
            variants={staggerContainer}
          >
            <motion.div
              className="text-center p-6 bg-white/5 backdrop-blur-sm rounded-xl border border-white/10"
              variants={fadeInUp}
              whileHover={{ scale: 1.05, backgroundColor: "rgba(255, 255, 255, 0.1)" }}
              transition={{ duration: 0.3 }}
            >
              <div className="w-12 h-12 bg-blue-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Code className="text-blue-400" size={24} />
              </div>
              <h3 className="font-semibold text-lg mb-2">Desarrollo Web</h3>
              <p className="text-gray-400 text-sm">React, TypeScript, Tailwind CSS</p>
            </motion.div>

            <motion.div
              className="text-center p-6 bg-white/5 backdrop-blur-sm rounded-xl border border-white/10"
              variants={fadeInUp}
              whileHover={{ scale: 1.05, backgroundColor: "rgba(255, 255, 255, 0.1)" }}
              transition={{ duration: 0.3 }}
            >
              <div className="w-12 h-12 bg-purple-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Palette className="text-purple-400" size={24} />
              </div>
              <h3 className="font-semibold text-lg mb-2">Diseño UI/UX</h3>
              <p className="text-gray-400 text-sm">Interfaces modernas y atractivas</p>
            </motion.div>

            <motion.div
              className="text-center p-6 bg-white/5 backdrop-blur-sm rounded-xl border border-white/10"
              variants={fadeInUp}
              whileHover={{ scale: 1.05, backgroundColor: "rgba(255, 255, 255, 0.1)" }}
              transition={{ duration: 0.3 }}
            >
              <div className="w-12 h-12 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Zap className="text-green-400" size={24} />
              </div>
              <h3 className="font-semibold text-lg mb-2">Optimización</h3>
              <p className="text-gray-400 text-sm">Rápido, responsivo y SEO</p>
            </motion.div>
          </motion.div>

          <motion.div
            className="text-center"
            variants={fadeInUp}
          >
            <motion.p
              className="text-lg text-gray-300 mb-8"
              variants={fadeInUp}
            >
              ¿Quieres llevar tu negocio al siguiente nivel con una presencia digital impactante?
              <br />
              <span className="text-blue-200 font-medium">Contáctame y hagamos algo increíble juntos</span>
            </motion.p>

            <motion.div
              className="flex flex-col sm:flex-row gap-4 justify-center items-center"
              variants={fadeInUp}
            >
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button
                  asChild
                  size="lg"
                  className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white text-lg px-8 py-6 shadow-xl border-0 font-semibold"
                >
                  <a
                    href="https://wa.me/51914315249?text=Hola! Me interesa una página web como GastroLink. ¿Podríamos conversar?"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center"
                  >
                    <svg className="mr-3" width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488"/>
                    </svg>
                    Conversemos por WhatsApp
                  </a>
                </Button>
              </motion.div>

              <motion.p
                className="text-sm text-gray-400 mt-2 sm:mt-0"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5 }}
              >
                +51 914 315 249
              </motion.p>
            </motion.div>

            <motion.div
              className="mt-8 pt-6 border-t border-gray-700/50"
              variants={fadeInUp}
            >
              <p className="text-xs text-gray-500">
                💼 Este proyecto forma parte de mi portafolio profesional •
                <span className="text-gray-400">Desarrollador Full Stack</span>
              </p>
            </motion.div>
          </motion.div>
        </div>
      </motion.section>
    </div>
  );
}
