import React from 'react';
import { motion } from 'framer-motion';
import { Building, Target, Users } from 'lucide-react';

const About = () => {
  return (
    <div className="py-20 px-4 text-white">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4">Sobre Renchi SPA</h1>
          <p className="text-lg text-blue-200 max-w-3xl mx-auto">
            Somos tu socio estratégico en la gestión del talento, comprometidos con el crecimiento y la excelencia de tu organización.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <img 
              className="rounded-lg shadow-2xl w-full h-auto object-cover"
              alt="Equipo de profesionales de RRHH colaborando en una oficina moderna"
             src="https://images.unsplash.com/photo-1627599936744-51d288f89af4" />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <h2 className="text-3xl font-bold mb-4">Nuestra Historia</h2>
            <p className="text-blue-200 mb-4">
              Fundada con la visión de revolucionar la consultoría de Recursos Humanos, Renchi SPA nació de la pasión por conectar el talento adecuado con las oportunidades correctas. Creemos que el éxito de una empresa reside en su gente.
            </p>
            <p className="text-blue-200">
              Con años de experiencia en el sector, nuestro equipo de expertos se dedica a ofrecer soluciones personalizadas que no solo resuelven los desafíos de hoy, sino que también preparan a tu empresa para el futuro.
            </p>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-3 gap-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="p-8 service-card rounded-xl"
          >
            <Building className="h-12 w-12 mx-auto mb-4 text-blue-300" />
            <h3 className="text-2xl font-bold mb-2">Nuestra Misión</h3>
            <p className="text-blue-200">
              Proveer soluciones de RRHH innovadoras y efectivas que impulsen el crecimiento sostenible de nuestros clientes y el desarrollo profesional de sus colaboradores.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="p-8 service-card rounded-xl"
          >
            <Target className="h-12 w-12 mx-auto mb-4 text-blue-300" />
            <h3 className="text-2xl font-bold mb-2">Nuestra Visión</h3>
            <p className="text-blue-200">
              Ser la consultora de Recursos Humanos líder y de mayor confianza en la región, reconocida por nuestra excelencia, integridad y capacidad para generar valor.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="p-8 service-card rounded-xl"
          >
            <Users className="h-12 w-12 mx-auto mb-4 text-blue-300" />
            <h3 className="text-2xl font-bold mb-2">Nuestros Valores</h3>
            <p className="text-blue-200">
              Compromiso, Integridad, Innovación, Colaboración y Pasión por las personas. Estos son los pilares que guían cada una de nuestras acciones.
            </p>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default About;