import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Filter, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { motion, AnimatePresence } from 'framer-motion';

const menuCategories = [
  { id: 'all', name: 'Todos', count: 24 },
  { id: 'entradas', name: 'Entradas', count: 6 },
  { id: 'principales', name: 'Platos Principales', count: 8 },
  { id: 'pescados', name: 'Pescados', count: 5 },
  { id: 'postres', name: 'Postres', count: 3 },
  { id: 'bebidas', name: 'Bebidas', count: 2 }
];

const menuItems = [
  {
    id: 1,
    name: "Tartar de Atún Rojo",
    description: "Atún rojo de almadraba, aguacate, mango, sésamo negro y vinagreta de soja",
    price: "18€",
    image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    category: "entradas",
    allergens: ["pescado", "sésamo"]
  },
  {
    id: 2,
    name: "Gyozas de Pato",
    description: "Gyozas caseras rellenas de pato confitado con salsa agridulce y cebollino",
    price: "14€",
    image: "https://images.unsplash.com/photo-1496116218417-1a781b1c416c?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    category: "entradas",
    allergens: ["gluten"]
  },
  {
    id: 3,
    name: "Risotto de Trufa Negra",
    description: "Cremoso risotto con trufa negra fresca, parmesano envejecido y aceite de trufa",
    price: "28€",
    image: "https://images.unsplash.com/photo-1476124369491-e7addf5db371?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    category: "principales",
    allergens: ["lácteos"]
  },
  {
    id: 4,
    name: "Salmón Teriyaki Fusion",
    description: "Salmón noruego glaseado con teriyaki, puré de wasabi y vegetales asiáticos",
    price: "24€",
    image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    category: "pescados",
    allergens: ["pescado", "soja"]
  },
  {
    id: 5,
    name: "Cordero Especiado",
    description: "Pierna de cordero con especias marroquíes, cuscús de verduras y yogur griego",
    price: "26€",
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    category: "principales",
    allergens: ["lácteos"]
  },
  {
    id: 6,
    name: "Taco de Pulpo",
    description: "Pulpo a la parrilla con salsa chimichurri, aguacate y cebolla morada",
    price: "16€",
    image: "https://images.unsplash.com/photo-1565299507177-b0ac66763828?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    category: "entradas",
    allergens: ["moluscos"]
  },
  {
    id: 7,
    name: "Tiramisú Deconstructado",
    description: "Nuestra versión moderna del clásico italiano con café etíope y mascarpone",
    price: "9€",
    image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    category: "postres",
    allergens: ["lácteos", "huevos", "gluten"]
  },
  {
    id: 8,
    name: "Lubina en Costra de Sal",
    description: "Lubina fresca en costra de sal con hierbas mediterráneas y aceite de limón",
    price: "22€",
    image: "https://images.unsplash.com/photo-1544943910-4c1dc44aab44?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    category: "pescados",
    allergens: ["pescado"]
  }
];

export default function Menu() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredItems = menuItems.filter(item => {
    const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5
      }
    }
  };

  const fadeInUp = {
    initial: { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  };

  return (
    <motion.div 
      className="py-12"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-4xl md:text-5xl font-bold text-restaurant-900 mb-4 text-center">
            Nuestro Menú
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto text-center">
            Una experiencia culinaria única que fusiona sabores del mundo con técnicas modernas
          </p>
        </motion.div>

        {/* Search and Filter */}
        <motion.div 
          className="mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className="flex flex-col sm:flex-row gap-4 mb-6">
            <motion.div 
              className="relative flex-1"
              whileFocus={{ scale: 1.02 }}
              transition={{ duration: 0.2 }}
            >
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <Input
                placeholder="Buscar platos..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 border-2 focus:border-restaurant-400"
              />
            </motion.div>
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button variant="outline" className="sm:w-auto w-full border-2 bg-white hover:bg-restaurant-50 font-semibold">
                <Filter className="mr-2" size={16} />
                Filtros
              </Button>
            </motion.div>
          </div>

          {/* Category Filter */}
          <motion.div 
            className="flex flex-wrap gap-2"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {menuCategories.map((category, index) => (
              <motion.div
                key={category.id}
                variants={itemVariants}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button
                  variant={selectedCategory === category.id ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedCategory(category.id)}
                  className={`transition-all duration-300 ${selectedCategory === category.id
                    ? "bg-restaurant-600 hover:bg-restaurant-700 shadow-lg text-white"
                    : "border-2 border-restaurant-600 bg-white text-restaurant-600 hover:bg-restaurant-600 hover:text-white"
                  }`}
                >
                  {category.name}
                  <motion.span 
                    className="ml-1 text-xs"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: index * 0.1 + 0.3 }}
                  >
                    ({category.count})
                  </motion.span>
                </Button>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        {/* Menu Items Grid */}
        <AnimatePresence mode="wait">
          <motion.div 
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            key={selectedCategory + searchTerm}
          >
            {filteredItems.map((item, index) => (
              <motion.div
                key={item.id}
                variants={itemVariants}
                whileHover={{ y: -10, scale: 1.02 }}
                transition={{ duration: 0.3 }}
                layout
              >
                <Card className="group overflow-hidden hover:shadow-2xl transition-all duration-300 border-2 hover:border-restaurant-200">
                  <div className="relative overflow-hidden h-48">
                    <motion.img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover"
                      whileHover={{ scale: 1.1 }}
                      transition={{ duration: 0.4 }}
                    />
                    <motion.div 
                      className="absolute top-4 right-4"
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: index * 0.1 + 0.3 }}
                      whileHover={{ scale: 1.1, rotate: 5 }}
                    >
                      <span className="bg-black/80 text-white px-3 py-1 rounded-full text-sm font-bold backdrop-blur-sm shadow-lg">
                        {item.price}
                      </span>
                    </motion.div>
                    
                    {/* Overlay on hover */}
                    <motion.div
                      className="absolute inset-0 bg-restaurant-900/80 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                      initial={{ opacity: 0 }}
                      whileHover={{ opacity: 1 }}
                    >
                      <motion.div
                        initial={{ scale: 0.8, opacity: 0 }}
                        whileHover={{ scale: 1, opacity: 1 }}
                        transition={{ duration: 0.2 }}
                      >
                        <Button className="bg-warm-500 hover:bg-warm-600 text-white shadow-xl font-semibold">
                          Ver Detalles
                        </Button>
                      </motion.div>
                    </motion.div>
                  </div>
                  <CardContent className="p-6">
                    <motion.h3 
                      className="text-xl font-semibold text-restaurant-900 mb-2"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: index * 0.1 + 0.4 }}
                    >
                      {item.name}
                    </motion.h3>
                    <motion.p 
                      className="text-gray-600 text-sm mb-4"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: index * 0.1 + 0.5 }}
                    >
                      {item.description}
                    </motion.p>
                    
                    {/* Allergens */}
                    {item.allergens.length > 0 && (
                      <motion.div 
                        className="mb-4"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: index * 0.1 + 0.6 }}
                      >
                        <p className="text-xs text-gray-500 mb-1">Alérgenos:</p>
                        <div className="flex flex-wrap gap-1">
                          {item.allergens.map((allergen, allergenIndex) => (
                            <motion.span 
                              key={allergen} 
                              className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded"
                              initial={{ opacity: 0, scale: 0 }}
                              animate={{ opacity: 1, scale: 1 }}
                              transition={{ delay: index * 0.1 + 0.7 + allergenIndex * 0.1 }}
                            >
                              {allergen}
                            </motion.span>
                          ))}
                        </div>
                      </motion.div>
                    )}
                    
                    <motion.div 
                      className="flex justify-between items-center"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 + 0.7 }}
                    >
                      <span className="text-2xl font-bold text-restaurant-600">{item.price}</span>
                      <motion.div
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <Button size="sm" className="bg-restaurant-600 hover:bg-restaurant-700 text-white shadow-lg font-semibold">
                          Añadir
                        </Button>
                      </motion.div>
                    </motion.div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* No results */}
        <AnimatePresence>
          {filteredItems.length === 0 && (
            <motion.div 
              className="text-center py-12"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
            >
              <motion.div
                initial={{ y: 20 }}
                animate={{ y: 0 }}
                className="text-gray-500 text-lg"
              >
                No se encontraron platos que coincidan con tu búsqueda.
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* CTA Section */}
        <motion.div 
          className="text-center mt-16 p-8 bg-restaurant-50 rounded-lg"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          whileHover={{ scale: 1.02 }}
        >
          <motion.h2
            className="text-2xl font-bold text-restaurant-900 mb-4 text-center"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            ¿Te ha gustado nuestro menú?
          </motion.h2>
          <motion.p
            className="text-gray-600 mb-6 text-center"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            Reserva tu mesa ahora y disfruta de una experiencia gastronómica única
          </motion.p>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Button asChild size="lg" className="bg-restaurant-600 hover:bg-restaurant-700 text-white shadow-xl font-semibold">
              <Link to="/reservar">Reservar Mesa</Link>
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </motion.div>
  );
}
