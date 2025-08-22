import { useState } from 'react';
import { Star, Filter, Calendar, ThumbsUp, Users, Award, TrendingUp, X, Send, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { motion, AnimatePresence } from 'framer-motion';

export default function Resenas() {
  const [selectedRating, setSelectedRating] = useState('all');
  const [sortBy, setSortBy] = useState('recent');
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);
  const [newReview, setNewReview] = useState({
    name: '',
    email: '',
    rating: 0,
    dish: '',
    comment: ''
  });

  // Datos de ejemplo de reseñas
  const reviews = [
    {
      id: 1,
      name: "María González",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612e9a7?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80",
      rating: 5,
      date: "2024-12-15",
      comment: "Una experiencia gastronómica increíble. Los sabores son únicos y el servicio excepcional. El risotto de trufa es simplemente espectacular. Sin duda, el mejor restaurante de fusión de Madrid.",
      dish: "Risotto de Trufa Negra",
      verified: true
    },
    {
      id: 2,
      name: "Carlos Ruiz",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80",
      rating: 5,
      date: "2024-12-12",
      comment: "Cada plato es una obra de arte. La creatividad del chef se nota en cada bocado. Ambiente perfecto para ocasiones especiales. Reserva obligatoria, ¡pero vale totalmente la pena!",
      dish: "Salmón Teriyaki Fusion",
      verified: true
    },
    {
      id: 3,
      name: "Ana Martín",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80",
      rating: 5,
      date: "2024-12-10",
      comment: "Celebramos nuestro aniversario aquí y fue mágico. La atención al detalle es impresionante. Los postres son divinos y el servicio muy atento sin ser agobiante.",
      dish: "Tiramisú Deconstructado",
      verified: true
    },
    {
      id: 4,
      name: "Javier López",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80",
      rating: 5,
      date: "2024-12-08",
      comment: "Como chef profesional, puedo decir que GastroLink está a otro nivel. La técnica y presentación son impecables. Una experiencia que recomiendo a cualquier amante de la buena cocina.",
      dish: "Cordero Especiado",
      verified: true
    },
    {
      id: 5,
      name: "Laura Fernández",
      avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80",
      rating: 4,
      date: "2024-12-05",
      comment: "Muy buena experiencia en general. Los sabores son innovadores y sorprendentes. El ambiente es elegante y moderno. Solo mejoraría el tiempo de espera entre platos.",
      dish: "Tartar de Atún Rojo",
      verified: true
    },
    {
      id: 6,
      name: "Roberto Sánchez",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80",
      rating: 5,
      date: "2024-12-03",
      comment: "Impresionante fusión de sabores. Cada plato cuenta una historia. El servicio es excepcional y el ambiente perfecto para una cena romántica. Volveremos sin duda.",
      dish: "Lubina en Costra de Sal",
      verified: true
    },
    {
      id: 7,
      name: "Carmen Díaz",
      avatar: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80",
      rating: 5,
      date: "2024-12-01",
      comment: "Una experiencia culinaria única. La creatividad y calidad de los platos es excepcional. El personal es muy profesional y conoce perfectamente el menú. Altamente recomendado.",
      dish: "Gyozas de Pato",
      verified: true
    },
    {
      id: 8,
      name: "Miguel Torres",
      avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80",
      rating: 4,
      date: "2024-11-28",
      comment: "Buena relación calidad-precio para la calidad que ofrecen. Los platos están muy bien ejecutados y el servicio es atento. Ambiente elegante ideal para cenas de negocios.",
      dish: "Taco de Pulpo",
      verified: true
    }
  ];

  // Estadísticas
  const stats = {
    totalReviews: 547,
    averageRating: 4.9,
    fiveStars: 89,
    fourStars: 9,
    threeStars: 1,
    twoStars: 1,
    oneStars: 0
  };

  // Filtrar reseñas
  const filteredReviews = reviews.filter(review => {
    if (selectedRating === 'all') return true;
    return review.rating.toString() === selectedRating;
  }).sort((a, b) => {
    if (sortBy === 'recent') return new Date(b.date).getTime() - new Date(a.date).getTime();
    if (sortBy === 'rating') return b.rating - a.rating;
    return 0;
  });

  const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.4 }
  };

  const staggerContainer = {
    initial: { opacity: 0 },
    animate: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('es-ES', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const renderStars = (rating: number, size = 16) => {
    return [...Array(5)].map((_, i) => (
      <Star
        key={i}
        size={size}
        className={i < rating ? 'text-yellow-400 fill-current' : 'text-gray-300'}
      />
    ));
  };

  const handleSubmitReview = () => {
    // Aquí se implementaría la lógica para enviar la reseña a la base de datos
    console.log('Enviando reseña:', newReview);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-restaurant-50 to-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-4xl md:text-5xl font-bold text-restaurant-900 mb-4">
            Reseñas de Nuestros Clientes
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Descubre lo que dicen nuestros comensales sobre su experiencia en GastroLink
          </p>
        </motion.div>

        {/* Estadísticas */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12"
          initial="initial"
          animate="animate"
          variants={staggerContainer}
        >
          <motion.div variants={fadeInUp}>
            <Card className="text-center shadow-lg hover:shadow-xl transition-shadow">
              <CardContent className="p-6">
                <motion.div 
                  className="w-12 h-12 bg-restaurant-100 rounded-full flex items-center justify-center mx-auto mb-3"
                  whileHover={{ scale: 1.1, rotate: 10 }}
                  transition={{ duration: 0.3 }}
                >
                  <Star className="text-restaurant-600" size={24} />
                </motion.div>
                <div className="text-3xl font-bold text-restaurant-900 mb-1">{stats.averageRating}</div>
                <div className="flex justify-center mb-2">
                  {renderStars(5, 14)}
                </div>
                <div className="text-sm text-gray-600">Puntuación Media</div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div variants={fadeInUp}>
            <Card className="text-center shadow-lg hover:shadow-xl transition-shadow">
              <CardContent className="p-6">
                <motion.div 
                  className="w-12 h-12 bg-restaurant-100 rounded-full flex items-center justify-center mx-auto mb-3"
                  whileHover={{ scale: 1.1, rotate: 10 }}
                  transition={{ duration: 0.3 }}
                >
                  <Users className="text-restaurant-600" size={24} />
                </motion.div>
                <div className="text-3xl font-bold text-restaurant-900 mb-1">{stats.totalReviews}</div>
                <div className="text-sm text-gray-600">Reseñas Totales</div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div variants={fadeInUp}>
            <Card className="text-center shadow-lg hover:shadow-xl transition-shadow">
              <CardContent className="p-6">
                <motion.div 
                  className="w-12 h-12 bg-restaurant-100 rounded-full flex items-center justify-center mx-auto mb-3"
                  whileHover={{ scale: 1.1, rotate: 10 }}
                  transition={{ duration: 0.3 }}
                >
                  <Award className="text-restaurant-600" size={24} />
                </motion.div>
                <div className="text-3xl font-bold text-restaurant-900 mb-1">{stats.fiveStars}%</div>
                <div className="text-sm text-gray-600">5 Estrellas</div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div variants={fadeInUp}>
            <Card className="text-center shadow-lg hover:shadow-xl transition-shadow">
              <CardContent className="p-6">
                <motion.div 
                  className="w-12 h-12 bg-restaurant-100 rounded-full flex items-center justify-center mx-auto mb-3"
                  whileHover={{ scale: 1.1, rotate: 10 }}
                  transition={{ duration: 0.3 }}
                >
                  <TrendingUp className="text-restaurant-600" size={24} />
                </motion.div>
                <div className="text-3xl font-bold text-restaurant-900 mb-1">98%</div>
                <div className="text-sm text-gray-600">Recomiendan</div>
              </CardContent>
            </Card>
          </motion.div>
        </motion.div>

        {/* Filtros */}
        <motion.div
          className="flex flex-col sm:flex-row gap-4 mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <div className="flex-1">
            <Select value={selectedRating} onValueChange={setSelectedRating}>
              <SelectTrigger className="h-12 border-2 bg-white">
                <Filter className="mr-2" size={16} />
                <SelectValue placeholder="Filtrar por puntuación" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todas las puntuaciones</SelectItem>
                <SelectItem value="5">5 estrellas</SelectItem>
                <SelectItem value="4">4 estrellas</SelectItem>
                <SelectItem value="3">3 estrellas</SelectItem>
                <SelectItem value="2">2 estrellas</SelectItem>
                <SelectItem value="1">1 estrella</SelectItem>
              </SelectContent>
            </Select>
          </div>
          
          <div className="flex-1">
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="h-12 border-2 bg-white">
                <Calendar className="mr-2" size={16} />
                <SelectValue placeholder="Ordenar por" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="recent">Más recientes</SelectItem>
                <SelectItem value="rating">Mayor puntuación</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </motion.div>

        {/* Grid de Reseñas */}
        {filteredReviews.length === 0 ? (
          <motion.div
            className="text-center py-12"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <div className="bg-gray-50 rounded-xl p-8 max-w-md mx-auto">
              <Star className="mx-auto mb-4 text-gray-400" size={48} />
              <h3 className="text-xl font-semibold text-gray-700 mb-2">No se encontraron reseñas</h3>
              <p className="text-gray-500">Intenta cambiar los filtros para ver más reseñas.</p>
            </div>
          </motion.div>
        ) : (
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            initial="initial"
            animate="animate"
            variants={staggerContainer}
            key={`${selectedRating}-${sortBy}`}
          >
            {filteredReviews.map((review, index) => (
              <motion.div
                key={review.id}
                variants={fadeInUp}
                whileHover={{ y: -5, scale: 1.02 }}
                transition={{ duration: 0.3 }}
              >
              <Card className="h-full shadow-lg hover:shadow-xl transition-all duration-300 border-0">
                <CardContent className="p-6 h-full flex flex-col">
                  {/* Header de la reseña */}
                  <div className="flex items-start space-x-4 mb-4">
                    <motion.div
                      whileHover={{ scale: 1.1 }}
                      transition={{ duration: 0.3 }}
                    >
                      <img
                        src={review.avatar}
                        alt={review.name}
                        className="w-12 h-12 rounded-full object-cover border-2 border-restaurant-200"
                      />
                    </motion.div>
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-1">
                        <h3 className="font-semibold text-restaurant-900">{review.name}</h3>
                        {review.verified && (
                          <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.5, type: "spring" }}
                        className="bg-green-100 rounded-full p-1"
                      >
                            <ThumbsUp className="text-green-600" size={12} />
                          </motion.div>
                        )}
                      </div>
                      <div className="flex items-center space-x-2 mb-1">
                        <div className="flex">
                          {renderStars(review.rating, 14)}
                        </div>
                        <span className="text-sm text-gray-500">{formatDate(review.date)}</span>
                      </div>
                      <div className="text-xs text-restaurant-600 bg-restaurant-50 px-2 py-1 rounded-full inline-block">
                        {review.dish}
                      </div>
                    </div>
                  </div>

                  {/* Comentario */}
                  <motion.p
                    className="text-gray-700 leading-relaxed flex-1"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.3 }}
                  >
                    "{review.comment}"
                  </motion.p>

                  {/* Footer con acciones */}
                  <motion.div
                    className="mt-4 pt-4 border-t border-gray-100"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.4 }}
                  >
                    <div className="flex items-center justify-between text-sm text-gray-500">
                      <span>Reseña verificada</span>
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="text-restaurant-600 hover:text-restaurant-700 font-medium"
                      >
                        Útil
                      </motion.button>
                    </div>
                  </motion.div>
                </CardContent>
              </Card>
              </motion.div>
            ))}
          </motion.div>
        )}

        {/* Call to Action */}
        <motion.div
          className="text-center mt-16 p-8 bg-restaurant-50 rounded-xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          whileHover={{ scale: 1.02 }}
        >
          <motion.h2
            className="text-2xl font-bold text-restaurant-900 mb-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.0 }}
          >
            ¿Has cenado con nosotros?
          </motion.h2>
          <motion.p
            className="text-gray-600 mb-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.1 }}
          >
            Comparte tu experiencia y ayuda a otros comensales a descubrir GastroLink
          </motion.p>
          <motion.div
            className="flex justify-center"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.2 }}
          >
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button
                size="lg"
                className="bg-restaurant-600 hover:bg-restaurant-700 shadow-lg"
                onClick={() => setShowReviewForm(true)}
              >
                Escribir Reseña
              </Button>
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Modal de Escribir Reseña */}
        <AnimatePresence>
          {showReviewForm && (
            <motion.div
              className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={(e) => e.target === e.currentTarget && setShowReviewForm(false)}
            >
              <motion.div
                className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                transition={{ duration: 0.3 }}
              >
                <div className="p-6">
                  {/* Header */}
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-2xl font-bold text-restaurant-900">
                      Escribir Reseña
                    </h3>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setShowReviewForm(false)}
                      className="hover:bg-gray-100"
                    >
                      <X size={20} />
                    </Button>
                  </div>

                  {/* Formulario */}
                  <form onSubmit={(e) => {
                    e.preventDefault();
                    // Aquí se agregaría la lógica para enviar la reseña
                    console.log('Nueva reseña:', newReview);
                    setShowReviewForm(false);
                    setShowSuccessMessage(true);
                    // Ocultar mensaje después de 4 segundos
                    setTimeout(() => setShowSuccessMessage(false), 4000);
                    setNewReview({ name: '', email: '', rating: 0, dish: '', comment: '' });
                  }} className="space-y-6">
                    {/* Información personal */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Nombre completo *
                        </label>
                        <Input
                          type="text"
                          required
                          value={newReview.name}
                          onChange={(e) => setNewReview({...newReview, name: e.target.value})}
                          placeholder="Tu nombre"
                          className="border-2 focus:border-restaurant-400"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Email *
                        </label>
                        <Input
                          type="email"
                          required
                          value={newReview.email}
                          onChange={(e) => setNewReview({...newReview, email: e.target.value})}
                          placeholder="tu@email.com"
                          className="border-2 focus:border-restaurant-400"
                        />
                      </div>
                    </div>

                    {/* Calificación */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Calificación *
                      </label>
                      <div className="flex items-center space-x-1">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <motion.button
                            key={star}
                            type="button"
                            onClick={() => setNewReview({...newReview, rating: star})}
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            className="focus:outline-none"
                          >
                            <Star
                              size={32}
                              className={star <= newReview.rating
                                ? 'text-yellow-400 fill-current'
                                : 'text-gray-300 hover:text-yellow-200'
                              }
                            />
                          </motion.button>
                        ))}
                        <span className="ml-3 text-sm text-gray-600">
                          {newReview.rating > 0 && `${newReview.rating} estrella${newReview.rating > 1 ? 's' : ''}`}
                        </span>
                      </div>
                    </div>

                    {/* Plato favorito */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Plato que probaste (opcional)
                      </label>
                      <Input
                        type="text"
                        value={newReview.dish}
                        onChange={(e) => setNewReview({...newReview, dish: e.target.value})}
                        placeholder="Ej: Risotto de Trufa Negra"
                        className="border-2 focus:border-restaurant-400"
                      />
                    </div>

                    {/* Comentario */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Tu experiencia *
                      </label>
                      <Textarea
                        required
                        value={newReview.comment}
                        onChange={(e) => setNewReview({...newReview, comment: e.target.value})}
                        placeholder="Comparte tu experiencia en GastroLink... ¿Qué te pareció la comida, el servicio, el ambiente?"
                        rows={4}
                        className="border-2 focus:border-restaurant-400 resize-none"
                      />
                      <p className="text-xs text-gray-500 mt-1">
                        Mínimo 20 caracteres ({newReview.comment.length}/20)
                      </p>
                    </div>

                    {/* Términos */}
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <p className="text-xs text-gray-600">
                        Al enviar esta reseña, confirmas que has visitado nuestro restaurante y
                        aceptas que tu reseña puede ser publicada en nuestro sitio web.
                        Tu email no será mostrado públicamente.
                      </p>
                    </div>

                    {/* Botones */}
                    <div className="flex flex-col sm:flex-row gap-3 pt-4">
                      <Button
                        type="button"
                        variant="outline"
                        onClick={() => setShowReviewForm(false)}
                        className="flex-1 border-2"
                      >
                        Cancelar
                      </Button>
                      <Button
                        type="submit"
                        disabled={!newReview.name || !newReview.email || newReview.rating === 0 || newReview.comment.length < 20}
                        className="flex-1 bg-restaurant-600 hover:bg-restaurant-700 disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        <Send className="mr-2" size={16} />
                        Enviar Reseña
                      </Button>
                    </div>
                  </form>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Mensaje de Éxito */}
        <AnimatePresence>
          {showSuccessMessage && (
            <motion.div
              className="fixed top-20 left-1/2 transform -translate-x-1/2 z-50"
              initial={{ opacity: 0, y: -100, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -100, scale: 0.9 }}
              transition={{ duration: 0.5, type: "spring", stiffness: 200 }}
            >
              <div className="bg-white rounded-xl shadow-2xl border-2 border-green-200 p-6 max-w-md mx-4">
                <div className="flex items-center space-x-4">
                  <motion.div
                    className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.2, type: "spring", stiffness: 300 }}
                  >
                    <motion.div
                      animate={{ rotate: [0, 360] }}
                      transition={{ duration: 0.6, delay: 0.3 }}
                    >
                      <Check className="text-green-600" size={24} />
                    </motion.div>
                  </motion.div>
                  <div className="flex-1">
                    <motion.h3
                      className="font-bold text-lg text-gray-900 mb-1"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.3 }}
                    >
                      ¡Reseña Enviada!
                    </motion.h3>
                    <motion.p
                      className="text-gray-600 text-sm"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.4 }}
                    >
                      Gracias por compartir tu experiencia. Tu reseña será revisada y publicada pronto.
                    </motion.p>
                  </div>
                  <motion.button
                    onClick={() => setShowSuccessMessage(false)}
                    className="text-gray-400 hover:text-gray-600 transition-colors"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                  >
                    <X size={20} />
                  </motion.button>
                </div>

                {/* Barra de progreso */}
                <motion.div
                  className="mt-4 h-1 bg-gray-200 rounded-full overflow-hidden"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.6 }}
                >
                  <motion.div
                    className="h-full bg-green-500 rounded-full"
                    initial={{ width: "100%" }}
                    animate={{ width: "0%" }}
                    transition={{ duration: 4, ease: "linear" }}
                  />
                </motion.div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
