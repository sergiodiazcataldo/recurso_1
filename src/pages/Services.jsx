import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';
import { CheckCircle } from 'lucide-react';

const services = [
  {
    title: 'Asesoramiento Básico',
    price: '$299',
    period: '/mes',
    features: [
      'Análisis de perfiles',
      'Estrategias de reclutamiento',
      'Soporte por email',
    ],
    cta: 'Comenzar Ahora',
  },
  {
    title: 'Paquete Profesional',
    price: '$599',
    period: '/mes',
    features: [
      'Todo en Básico',
      'Evaluación de desempeño',
      'Planes de capacitación',
      'Soporte prioritario',
    ],
    cta: 'Elegir Profesional',
    popular: true,
  },
  {
    title: 'Plan Empresarial',
    price: 'Personalizado',
    period: '',
    features: [
      'Todo en Profesional',
      'Consultoría in-situ',
      'Desarrollo de liderazgo',
      'Gestión del cambio',
    ],
    cta: 'Contactar Ventas',
  },
];

const Services = () => {
  const { toast } = useToast();

  const handlePayment = () => {
    toast({
      title: "Función no implementada 🚧",
      description: "¡Esta función aún no está implementada, pero no te preocupes! Puedes solicitarla en tu próximo mensaje. 🚀",
    });
  };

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
    <div className="py-20 px-4 text-white">
      <div className="container mx-auto text-center">
        <motion.h1 
          className="text-4xl md:text-5xl font-extrabold mb-4"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          Nuestros Planes de Asesoramiento
        </motion.h1>
        <motion.p 
          className="text-lg text-blue-200 max-w-2xl mx-auto mb-12"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          Soluciones flexibles y escalables diseñadas para potenciar el capital humano de tu empresa.
        </motion.p>

        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {services.map((service, index) => (
            <motion.div
              key={index}
              className={`service-card rounded-xl p-8 flex flex-col ${service.popular ? 'border-blue-400 border-2' : ''}`}
              variants={itemVariants}
            >
              {service.popular && (
                <div className="bg-blue-400 text-white text-xs font-bold px-3 py-1 rounded-full absolute -top-3 right-6">
                  MÁS POPULAR
                </div>
              )}
              <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
              <div className="mb-6">
                <span className="text-5xl font-extrabold">{service.price}</span>
                <span className="text-lg text-blue-200">{service.period}</span>
              </div>
              <ul className="text-left space-y-3 mb-8 flex-grow">
                {service.features.map((feature, i) => (
                  <li key={i} className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-blue-300 mr-3" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              <Button
                onClick={handlePayment}
                className={`w-full ${service.popular ? 'bg-blue-500 hover:bg-blue-600 text-white' : 'bg-white/20 hover:bg-white/30'}`}
              >
                {service.cta}
              </Button>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
};

export default Services;