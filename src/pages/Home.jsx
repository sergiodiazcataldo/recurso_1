import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ArrowRight, Briefcase, Users, TrendingUp } from 'lucide-react';

const Home = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: 'spring',
        stiffness: 100,
      },
    },
  };

  return (
    <div className="text-white hero-pattern">
      <motion.div
        className="container mx-auto px-4 py-20 md:py-32 text-center"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.h1
          className="text-4xl md:text-6xl font-extrabold tracking-tight mb-4"
          variants={itemVariants}
        >
          Potenciamos el Talento, Impulsamos el Éxito
        </motion.h1>
        <motion.p
          className="text-lg md:text-xl max-w-3xl mx-auto text-blue-200 mb-8"
          variants={itemVariants}
        >
          En <span className="font-semibold">Consultoría RRHH Renchi SPA</span>, transformamos organizaciones a través de la gestión estratégica del capital humano.
        </motion.p>
        <motion.div variants={itemVariants}>
          <Button asChild size="lg" className="bg-white text-blue-600 hover:bg-blue-100">
            <Link to="/servicios">
              Descubre Nuestros Servicios <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </motion.div>
      </motion.div>

      <div className="py-16 bg-white/5">
        <div className="container mx-auto px-4">
          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <motion.div className="p-6" variants={itemVariants}>
              <Briefcase className="h-12 w-12 mx-auto mb-4 text-blue-300" />
              <h3 className="text-xl font-bold mb-2">Reclutamiento Estratégico</h3>
              <p className="text-blue-200">Atraemos y seleccionamos al mejor talento para tu equipo.</p>
            </motion.div>
            <motion.div className="p-6" variants={itemVariants}>
              <Users className="h-12 w-12 mx-auto mb-4 text-blue-300" />
              <h3 className="text-xl font-bold mb-2">Desarrollo Organizacional</h3>
              <p className="text-blue-200">Fomentamos una cultura de crecimiento y colaboración.</p>
            </motion.div>
            <motion.div className="p-6" variants={itemVariants}>
              <TrendingUp className="h-12 w-12 mx-auto mb-4 text-blue-300" />
              <h3 className="text-xl font-bold mb-2">Capacitación y Desempeño</h3>
              <p className="text-blue-200">Potenciamos las habilidades de tus colaboradores para el éxito.</p>
            </motion.div>
          </motion.div>
        </div>
      </div>

      <div className="py-20">
        <div className="container mx-auto px-4 text-center">
          <motion.h2 
            className="text-3xl md:text-4xl font-bold mb-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            ¿Listo para transformar tu equipo?
          </motion.h2>
          <motion.p 
            className="text-lg text-blue-200 max-w-2xl mx-auto mb-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            Contáctanos hoy y descubre cómo podemos ayudarte a alcanzar tus objetivos empresariales.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <Button asChild size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-blue-600">
              <Link to="/contacto">
                Hablemos
              </Link>
            </Button>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Home;