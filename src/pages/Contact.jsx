import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/components/ui/use-toast';
import { Phone, Mail, MapPin } from 'lucide-react';

const Contact = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData((prev) => ({ ...prev, [id]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    toast({
      title: "Mensaje Enviado (Simulación) 📬",
      description: "Gracias por tu mensaje. Nos pondremos en contacto contigo pronto.",
    });
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <div className="py-20 px-4 text-white">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4">Ponte en Contacto</h1>
          <p className="text-lg text-blue-200 max-w-2xl mx-auto">
            ¿Tienes alguna pregunta o quieres iniciar un proyecto? Estamos aquí para ayudarte.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="space-y-8"
          >
            <div className="flex items-start space-x-4">
              <div className="p-3 bg-white/10 rounded-full">
                <Mail className="h-6 w-6 text-blue-300" />
              </div>
              <div>
                <h3 className="text-xl font-bold">Email</h3>
                <p className="text-blue-200">Envíanos un correo para consultas</p>
                <a href="mailto:contacto@renchispa.com" className="text-blue-300 hover:underline">
                  contacto@renchispa.com
                </a>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <div className="p-3 bg-white/10 rounded-full">
                <Phone className="h-6 w-6 text-blue-300" />
              </div>
              <div>
                <h3 className="text-xl font-bold">Teléfono</h3>
                <p className="text-blue-200">Llámanos para una atención más rápida</p>
                <a href="tel:+56912345678" className="text-blue-300 hover:underline">
                  +56 9 1234 5678
                </a>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <div className="p-3 bg-white/10 rounded-full">
                <MapPin className="h-6 w-6 text-blue-300" />
              </div>
              <div>
                <h3 className="text-xl font-bold">Oficina</h3>
                <p className="text-blue-200">Visítanos en nuestra sede central</p>
                <p className="text-blue-300">Av. Providencia 123, Santiago, Chile</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="p-8 service-card rounded-xl"
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <Label htmlFor="name" className="text-white">Nombre Completo</Label>
                <Input
                  id="name"
                  type="text"
                  placeholder="Tu nombre"
                  value={formData.name}
                  onChange={handleChange}
                  className="bg-white/10 border-white/20 text-white placeholder:text-gray-400"
                  required
                />
              </div>
              <div>
                <Label htmlFor="email" className="text-white">Correo Electrónico</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="tu@email.com"
                  value={formData.email}
                  onChange={handleChange}
                  className="bg-white/10 border-white/20 text-white placeholder:text-gray-400"
                  required
                />
              </div>
              <div>
                <Label htmlFor="message" className="text-white">Mensaje</Label>
                <textarea
                  id="message"
                  rows="4"
                  placeholder="¿Cómo podemos ayudarte?"
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full rounded-md border border-input bg-white/10 px-3 py-2 text-sm text-white placeholder:text-gray-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  required
                ></textarea>
              </div>
              <Button type="submit" className="w-full bg-blue-500 hover:bg-blue-600 text-white">
                Enviar Mensaje
              </Button>
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Contact;