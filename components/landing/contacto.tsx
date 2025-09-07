"use client";

import { Mail, Phone, User, Send } from "lucide-react";
import { useState } from "react";
import { Button } from "../ui/button";

export default function Contacto() {
  const [formData, setFormData] = useState({
    nombre: "",
    asunto: "",
    email: "",
    telefono: "",
    mensaje: ""
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Aquí puedes agregar la lógica para enviar el formulario
    console.log("Datos del formulario:", formData);
    // Resetear el formulario
    setFormData({
      nombre: "",
      asunto: "",
      email: "",
      telefono: "",
      mensaje: ""
    });
  };

  return (
    <section id="contacto" className="py-20 bg-white">
      <div className="container mx-auto px-4 max-w-6xl">
        {/* Header minimalista */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-light text-gray-900 mb-4">
            Contacto
          </h2>
          <div className="w-16 h-px bg-gray-300 mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          {/* Información de contacto minimalista */}
          <div className="space-y-12">
            <div>
              <h3 className="text-2xl font-light text-gray-900 mb-8">
                Hablemos
              </h3>
              <p className="text-gray-600 text-lg leading-relaxed">
                Estamos aquí para ayudarte con cualquier consulta sobre 
                nuestros servicios de impresión y productos personalizados.
              </p>
            </div>

            {/* Detalles de contacto simplificados */}
            <div className="space-y-8">
              <div className="flex items-center gap-4">
                <Mail className="w-5 h-5 text-gray-400" />
                <div>
                  <p className="text-gray-900 font-medium">info@mucura.com</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <Phone className="w-5 h-5 text-gray-400" />
                <div>
                  <p className="text-gray-900 font-medium">+57 317 852 0000</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <User className="w-5 h-5 text-gray-400" />
                <div>
                  <p className="text-gray-900 font-medium">Lun - Vie: 8:00 AM - 6:00 PM</p>
                </div>
              </div>
            </div>
          </div>

          {/* Formulario minimalista */}
          <div className="bg-gray-50 p-12 rounded-xl">
            <h3 className="text-2xl font-light text-gray-900 mb-8">
              Envíanos un mensaje
            </h3>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Nombre */}
              <div>
                <input
                  type="text"
                  id="nombre"
                  name="nombre"
                  value={formData.nombre}
                  onChange={handleChange}
                  required
                  className="w-full px-0 py-4 border-0 border-b border-gray-300 bg-transparent focus:border-gray-900 transition-colors duration-200 text-lg"
                  placeholder="Nombre completo"
                />
              </div>

              {/* Asunto */}
              <div>
                <input
                  type="text"
                  id="asunto"
                  name="asunto"
                  value={formData.asunto}
                  onChange={handleChange}
                  required
                  className="w-full px-0 py-4 border-0 border-b border-gray-300 bg-transparent focus:border-gray-900 transition-colors duration-200 text-lg"
                  placeholder="Asunto"
                />
              </div>

              {/* Email */}
              <div>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-0 py-4 border-0 border-b border-gray-300 bg-transparent focus:border-gray-900 transition-colors duration-200 text-lg"
                  placeholder="Email"
                />
              </div>

              {/* Teléfono */}
              <div>
                <input
                  type="tel"
                  id="telefono"
                  name="telefono"
                  value={formData.telefono}
                  onChange={handleChange}
                  className="w-full px-0 py-4 border-0 border-b border-gray-300 bg-transparent focus:border-gray-900 transition-colors duration-200 text-lg"
                  placeholder="Teléfono (opcional)"
                />
              </div>

              {/* Mensaje */}
              <div>
                <textarea
                  id="mensaje"
                  name="mensaje"
                  value={formData.mensaje}
                  onChange={handleChange}
                  required
                  rows={4}
                  className="w-full px-0 py-4 border-0 border-b border-gray-300 bg-transparent focus:border-gray-900 transition-colors duration-200 text-lg resize-none"
                  placeholder="Mensaje"
                />
              </div>

              {/* Botón minimalista */}
              <Button
                type="submit"
                className="w-full text-white py-4 px-8 text-lg hover:cursor-pointer mt-8"
              >
                <Send  />
                Enviar mensaje
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}