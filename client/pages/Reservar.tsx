import { useState } from 'react';
import { Calendar, Clock, Users, Phone, Mail, User, MapPin, Check, AlertCircle, Star, Heart, Utensils, PartyPopper } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { motion, AnimatePresence } from 'framer-motion';

export default function Reservar() {
  const [currentStep, setCurrentStep] = useState(1);
  const [reservationData, setReservationData] = useState({
    date: '',
    time: '',
    guests: '',
    name: '',
    email: '',
    phone: '',
    specialRequests: ''
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Available time slots
  const timeSlots = [
    '12:00', '12:30', '13:00', '13:30', '14:00', '14:30',
    '19:00', '19:30', '20:00', '20:30', '21:00', '21:30', '22:00'
  ];

  // Get next 30 days for date selection
  const getAvailableDates = () => {
    const dates = [];
    const today = new Date();
    for (let i = 1; i <= 30; i++) {
      const date = new Date(today);
      date.setDate(today.getDate() + i);
      dates.push(date.toISOString().split('T')[0]);
    }
    return dates;
  };

  const validateStep = (step: number) => {
    const newErrors: Record<string, string> = {};
    
    if (step === 1) {
      if (!reservationData.date) newErrors.date = 'Selecciona una fecha';
      if (!reservationData.time) newErrors.time = 'Selecciona una hora';
      if (!reservationData.guests) newErrors.guests = 'Indica el número de comensales';
    }
    
    if (step === 2) {
      if (!reservationData.name) newErrors.name = 'El nombre es obligatorio';
      if (!reservationData.email) newErrors.email = 'El email es obligatorio';
      if (!reservationData.phone) newErrors.phone = 'El teléfono es obligatorio';
      if (reservationData.email && !/\S+@\S+\.\S+/.test(reservationData.email)) {
        newErrors.email = 'Email inválido';
      }
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNextStep = () => {
    if (validateStep(currentStep)) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleSubmitReservation = async () => {
    if (!validateStep(2)) return;
    
    setIsSubmitting(true);
    
    // Simulate API call - will be replaced with Supabase
    setTimeout(() => {
      setIsSubmitting(false);
      setCurrentStep(3); // Success step
      // Scroll to top para ver la confirmación
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 2000);
  };

  const updateReservationData = (field: string, value: string) => {
    setReservationData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const fadeInUp = {
    initial: { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.5 }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-restaurant-50 to-white py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-4xl md:text-5xl font-bold text-restaurant-900 mb-4">
            Reserva tu Mesa
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Asegura tu lugar en GastroLink. Solo necesitamos unos datos para confirmar tu reserva.
          </p>
        </motion.div>

        {/* Progress Steps */}
        <motion.div 
          className="mb-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <div className="flex items-center justify-center space-x-4">
            {[1, 2, 3].map((step) => (
              <div key={step} className="flex items-center">
                <motion.div 
                  className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold ${
                    step <= currentStep 
                      ? 'bg-restaurant-600 text-white' 
                      : 'bg-gray-200 text-gray-500'
                  }`}
                  whileHover={{ scale: 1.1 }}
                  animate={step === currentStep ? { scale: [1, 1.1, 1] } : {}}
                  transition={{ duration: 0.5 }}
                >
                  {step < currentStep ? <Check size={20} /> : step}
                </motion.div>
                {step < 3 && (
                  <div className={`w-12 h-1 mx-2 ${
                    step < currentStep ? 'bg-restaurant-600' : 'bg-gray-200'
                  }`} />
                )}
              </div>
            ))}
          </div>
          <div className="flex justify-center mt-4 text-sm text-gray-600">
            <span className="text-center">
              {currentStep === 1 && "Fecha y Hora"}
              {currentStep === 2 && "Datos de Contacto"}
              {currentStep === 3 && "Confirmación"}
            </span>
          </div>
        </motion.div>

        <AnimatePresence mode="wait">
          {/* Step 1: Date, Time, Guests */}
          {currentStep === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              transition={{ duration: 0.5 }}
            >
              <Card className="shadow-xl border-0">
                <CardHeader>
                  <CardTitle className="text-2xl text-restaurant-900 flex items-center">
                    <Calendar className="mr-2 text-restaurant-600" />
                    Selecciona Fecha y Hora
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Date Selection */}
                    <div>
                      <Label className="text-base font-semibold text-gray-700 mb-2 block">
                        Fecha de la Reserva
                      </Label>
                      <Select onValueChange={(value) => updateReservationData('date', value)}>
                        <SelectTrigger className={`h-12 ${errors.date ? 'border-red-500' : ''}`}>
                          <SelectValue placeholder="Selecciona una fecha" />
                        </SelectTrigger>
                        <SelectContent>
                          {getAvailableDates().map((date) => (
                            <SelectItem key={date} value={date}>
                              {new Date(date).toLocaleDateString('es-ES', {
                                weekday: 'long',
                                year: 'numeric',
                                month: 'long',
                                day: 'numeric'
                              })}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      {errors.date && (
                        <motion.p 
                          className="text-red-500 text-sm mt-1 flex items-center"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                        >
                          <AlertCircle size={16} className="mr-1" />
                          {errors.date}
                        </motion.p>
                      )}
                    </div>

                    {/* Guest Count */}
                    <div>
                      <Label className="text-base font-semibold text-gray-700 mb-2 block">
                        Número de Comensales
                      </Label>
                      <Select onValueChange={(value) => updateReservationData('guests', value)}>
                        <SelectTrigger className={`h-12 ${errors.guests ? 'border-red-500' : ''}`}>
                          <SelectValue placeholder="¿Cuántos seréis?" />
                        </SelectTrigger>
                        <SelectContent>
                          {[1, 2, 3, 4, 5, 6, 7, 8].map((num) => (
                            <SelectItem key={num} value={num.toString()}>
                              {num} {num === 1 ? 'persona' : 'personas'}
                            </SelectItem>
                          ))}
                          <SelectItem value="9+">Más de 8 personas</SelectItem>
                        </SelectContent>
                      </Select>
                      {errors.guests && (
                        <motion.p 
                          className="text-red-500 text-sm mt-1 flex items-center"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                        >
                          <AlertCircle size={16} className="mr-1" />
                          {errors.guests}
                        </motion.p>
                      )}
                    </div>
                  </div>

                  {/* Time Selection */}
                  <div>
                    <Label className="text-base font-semibold text-gray-700 mb-3 block">
                      Hora de la Reserva
                    </Label>
                    <div className="grid grid-cols-3 md:grid-cols-6 gap-3">
                      {timeSlots.map((time) => (
                        <motion.button
                          key={time}
                          type="button"
                          onClick={() => updateReservationData('time', time)}
                          className={`p-3 rounded-lg border-2 transition-all font-medium ${
                            reservationData.time === time
                              ? 'bg-restaurant-600 text-white border-restaurant-600'
                              : 'bg-white text-gray-700 border-gray-200 hover:border-restaurant-400 hover:bg-restaurant-50'
                          }`}
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                        >
                          {time}
                        </motion.button>
                      ))}
                    </div>
                    {errors.time && (
                      <motion.p 
                        className="text-red-500 text-sm mt-2 flex items-center"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                      >
                        <AlertCircle size={16} className="mr-1" />
                        {errors.time}
                      </motion.p>
                    )}
                  </div>

                  <motion.div 
                    className="flex justify-end"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.3 }}
                  >
                    <Button 
                      onClick={handleNextStep}
                      size="lg" 
                      className="bg-restaurant-600 hover:bg-restaurant-700 px-8"
                    >
                      Continuar
                      <Calendar className="ml-2" size={18} />
                    </Button>
                  </motion.div>
                </CardContent>
              </Card>
            </motion.div>
          )}

          {/* Step 2: Contact Information */}
          {currentStep === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              transition={{ duration: 0.5 }}
            >
              <Card className="shadow-xl border-0">
                <CardHeader>
                  <CardTitle className="text-2xl text-restaurant-900 flex items-center">
                    <User className="mr-2 text-restaurant-600" />
                    Datos de Contacto
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Name */}
                    <div>
                      <Label htmlFor="name" className="text-base font-semibold text-gray-700 mb-2 block">
                        Nombre Completo
                      </Label>
                      <Input
                        id="name"
                        type="text"
                        placeholder="Tu nombre completo"
                        value={reservationData.name}
                        onChange={(e) => updateReservationData('name', e.target.value)}
                        className={`h-12 ${errors.name ? 'border-red-500' : ''}`}
                      />
                      {errors.name && (
                        <motion.p 
                          className="text-red-500 text-sm mt-1 flex items-center"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                        >
                          <AlertCircle size={16} className="mr-1" />
                          {errors.name}
                        </motion.p>
                      )}
                    </div>

                    {/* Email */}
                    <div>
                      <Label htmlFor="email" className="text-base font-semibold text-gray-700 mb-2 block">
                        Email
                      </Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="tu@email.com"
                        value={reservationData.email}
                        onChange={(e) => updateReservationData('email', e.target.value)}
                        className={`h-12 ${errors.email ? 'border-red-500' : ''}`}
                      />
                      {errors.email && (
                        <motion.p 
                          className="text-red-500 text-sm mt-1 flex items-center"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                        >
                          <AlertCircle size={16} className="mr-1" />
                          {errors.email}
                        </motion.p>
                      )}
                    </div>
                  </div>

                  {/* Phone */}
                  <div>
                    <Label htmlFor="phone" className="text-base font-semibold text-gray-700 mb-2 block">
                      Teléfono
                    </Label>
                    <Input
                      id="phone"
                      type="tel"
                      placeholder="+34 123 456 789"
                      value={reservationData.phone}
                      onChange={(e) => updateReservationData('phone', e.target.value)}
                      className={`h-12 ${errors.phone ? 'border-red-500' : ''}`}
                    />
                    {errors.phone && (
                      <motion.p 
                        className="text-red-500 text-sm mt-1 flex items-center"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                      >
                        <AlertCircle size={16} className="mr-1" />
                        {errors.phone}
                      </motion.p>
                    )}
                  </div>

                  {/* Special Requests */}
                  <div>
                    <Label htmlFor="requests" className="text-base font-semibold text-gray-700 mb-2 block">
                      Peticiones Especiales (Opcional)
                    </Label>
                    <Textarea
                      id="requests"
                      placeholder="Alergias, celebraciones, preferencias de mesa..."
                      value={reservationData.specialRequests}
                      onChange={(e) => updateReservationData('specialRequests', e.target.value)}
                      rows={4}
                    />
                  </div>

                  <div className="flex justify-between">
                    <Button 
                      onClick={() => setCurrentStep(1)}
                      variant="outline" 
                      size="lg"
                      className="border-restaurant-600 text-restaurant-600 hover:bg-restaurant-50"
                    >
                      Volver
                    </Button>
                    <Button 
                      onClick={handleSubmitReservation}
                      size="lg" 
                      className="bg-restaurant-600 hover:bg-restaurant-700 px-8"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? (
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                          className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
                        />
                      ) : (
                        <>
                          Confirmar Reserva
                          <Check className="ml-2" size={18} />
                        </>
                      )}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )}

          {/* Step 3: Confirmation */}
          {currentStep === 3 && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
            >
              <Card className="shadow-xl border-0 text-center overflow-hidden relative">
                {/* Confetti Background */}
                <motion.div
                  className="absolute inset-0 pointer-events-none"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5 }}
                >
                  {[...Array(20)].map((_, i) => (
                    <motion.div
                      key={i}
                      className="absolute w-2 h-2 bg-restaurant-400 rounded"
                      style={{
                        left: `${Math.random() * 100}%`,
                        top: `${Math.random() * 100}%`,
                      }}
                      animate={{
                        y: [0, -20, 0],
                        rotate: [0, 360],
                        scale: [1, 1.5, 1]
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        delay: Math.random() * 2
                      }}
                    />
                  ))}
                </motion.div>

                <CardContent className="p-8 relative z-10">
                  {/* Success Icon with Animation */}
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                    className="w-24 h-24 bg-gradient-to-br from-green-100 to-green-200 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg"
                  >
                    <motion.div
                      animate={{ rotate: [0, 360] }}
                      transition={{ duration: 0.6, delay: 0.4 }}
                    >
                      <Check className="text-green-600" size={48} />
                    </motion.div>
                  </motion.div>

                  {/* Celebratory Message */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                  >
                    <h2 className="text-4xl font-bold text-restaurant-900 mb-3">
                      ¡Éxito! ¡Reserva Confirmada!
                    </h2>
                    <div className="flex items-center justify-center gap-2 mb-4">
                      <PartyPopper className="text-yellow-500" size={20} />
                      <span className="text-lg text-restaurant-600 font-medium">
                        ¡Nos vemos pronto, {reservationData.name}!
                      </span>
                      <Heart className="text-red-500" size={20} />
                    </div>
                  </motion.div>

                  <motion.p
                    className="text-gray-600 mb-6 text-lg"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.6 }}
                  >
                    Tu mesa está reservada. Hemos enviado todos los detalles a{' '}
                    <strong className="text-restaurant-700">{reservationData.email}</strong>
                  </motion.p>

                  {/* Animated Message */}
                  <motion.div
                    className="bg-gradient-to-r from-restaurant-50 via-warm-50 to-restaurant-50 rounded-xl p-4 mb-8"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.8 }}
                  >
                    <div className="flex items-center justify-center gap-2 mb-2">
                      <Utensils className="text-restaurant-600" size={20} />
                      <span className="font-semibold text-restaurant-900">
                        ¡Prepárate para una experiencia única!
                      </span>
                      <Utensils className="text-restaurant-600" size={20} />
                    </div>
                    <p className="text-sm text-gray-600">
                      Nuestro equipo ya está preparando todo para ofrecerte la mejor experiencia gastronómica
                    </p>
                  </motion.div>

                  {/* Reservation Details Card */}
                  <motion.div
                    className="bg-white border-2 border-restaurant-200 rounded-xl p-6 mb-8 text-left shadow-lg"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.0 }}
                  >
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="font-bold text-xl text-restaurant-900">
                        Detalles de tu Reserva
                      </h3>
                      <div className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-semibold">
                        Confirmada
                      </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <motion.div
                        className="flex items-center p-3 bg-restaurant-50 rounded-lg"
                        whileHover={{ scale: 1.02 }}
                        transition={{ duration: 0.2 }}
                      >
                        <Calendar className="text-restaurant-600 mr-3" size={20} />
                        <div>
                          <p className="text-sm text-gray-600">Fecha</p>
                          <p className="font-semibold text-restaurant-900">
                            {new Date(reservationData.date).toLocaleDateString('es-ES', {
                              weekday: 'long',
                              day: 'numeric',
                              month: 'long'
                            })}
                          </p>
                        </div>
                      </motion.div>

                      <motion.div
                        className="flex items-center p-3 bg-restaurant-50 rounded-lg"
                        whileHover={{ scale: 1.02 }}
                        transition={{ duration: 0.2 }}
                      >
                        <Clock className="text-restaurant-600 mr-3" size={20} />
                        <div>
                          <p className="text-sm text-gray-600">Hora</p>
                          <p className="font-semibold text-restaurant-900">{reservationData.time}</p>
                        </div>
                      </motion.div>

                      <motion.div
                        className="flex items-center p-3 bg-restaurant-50 rounded-lg"
                        whileHover={{ scale: 1.02 }}
                        transition={{ duration: 0.2 }}
                      >
                        <Users className="text-restaurant-600 mr-3" size={20} />
                        <div>
                          <p className="text-sm text-gray-600">Comensales</p>
                          <p className="font-semibold text-restaurant-900">
                            {reservationData.guests} {reservationData.guests === '1' ? 'persona' : 'personas'}
                          </p>
                        </div>
                      </motion.div>

                      <motion.div
                        className="flex items-center p-3 bg-restaurant-50 rounded-lg"
                        whileHover={{ scale: 1.02 }}
                        transition={{ duration: 0.2 }}
                      >
                        <MapPin className="text-restaurant-600 mr-3" size={20} />
                        <div>
                          <p className="text-sm text-gray-600">Ubicación</p>
                          <p className="font-semibold text-restaurant-900">GastroLink Madrid</p>
                        </div>
                      </motion.div>
                    </div>

                    {reservationData.specialRequests && (
                      <motion.div
                        className="mt-4 p-3 bg-blue-50 rounded-lg border border-blue-200"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 1.2 }}
                      >
                        <p className="text-sm text-gray-600 mb-1">Peticiones especiales:</p>
                        <p className="text-restaurant-900 font-medium">{reservationData.specialRequests}</p>
                      </motion.div>
                    )}
                  </motion.div>

                  {/* Action Buttons */}
                  <motion.div
                    className="flex flex-col sm:flex-row gap-4 justify-center"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.4 }}
                  >
                    <motion.div
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <Button
                        onClick={() => window.location.href = '/'}
                        size="lg"
                        className="bg-restaurant-600 hover:bg-restaurant-700 shadow-lg px-8"
                      >
                        Explorar el Menú
                        <Utensils className="ml-2" size={18} />
                      </Button>
                    </motion.div>
                    <motion.div
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <Button
                        variant="outline"
                        size="lg"
                        className="border-2 border-restaurant-600 text-restaurant-600 hover:bg-restaurant-50 px-8"
                        onClick={() => {
                          // Crear evento de calendario
                          const event = {
                            title: 'Cena en GastroLink',
                            start: `${reservationData.date}T${reservationData.time}:00`,
                            description: `Reserva para ${reservationData.guests} personas en GastroLink`
                          };
                          alert('¡Próximamente podrás añadir esto a tu calendario!');
                        }}
                      >
                        Añadir al Calendario
                        <Calendar className="ml-2" size={18} />
                      </Button>
                    </motion.div>
                  </motion.div>

                  {/* Contact Info */}
                  <motion.div
                    className="mt-8 p-4 bg-gray-50 rounded-lg"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.6 }}
                  >
                    <p className="text-sm text-gray-600 mb-2">
                      ¿Tienes alguna pregunta o necesitas cambiar tu reserva?
                    </p>
                    <div className="flex flex-col sm:flex-row gap-3 justify-center items-center text-sm">
                      <a
                        href="tel:+34123456789"
                        className="flex items-center text-restaurant-600 hover:text-restaurant-700 transition-colors"
                      >
                        <Phone size={16} className="mr-1" />
                        +34 123 456 789
                      </a>
                      <span className="hidden sm:inline text-gray-400">|</span>
                      <a
                        href="mailto:reservas@gastrolink.es"
                        className="flex items-center text-restaurant-600 hover:text-restaurant-700 transition-colors"
                      >
                        <Mail size={16} className="mr-1" />
                        reservas@gastrolink.es
                      </a>
                    </div>
                  </motion.div>
                </CardContent>
              </Card>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Contact Info */}
        <motion.div 
          className="mt-12 text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <p className="text-gray-600 mb-4">
            ¿Necesitas ayuda con tu reserva?
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a 
              href="tel:+34123456789" 
              className="flex items-center text-restaurant-600 hover:text-restaurant-700 transition-colors"
            >
              <Phone size={18} className="mr-2" />
              +34 123 456 789
            </a>
            <a 
              href="mailto:info@gastrolink.es" 
              className="flex items-center text-restaurant-600 hover:text-restaurant-700 transition-colors"
            >
              <Mail size={18} className="mr-2" />
              info@gastrolink.es
            </a>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
