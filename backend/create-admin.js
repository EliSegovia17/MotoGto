const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config();

// Importar el modelo de usuario
const User = require('./dist/models/user.model.js').default;

const createAdmin = async () => {
  try {
    // Conectar a MongoDB
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/motogto');
    console.log('Conectado a MongoDB');

    // Verificar si ya existe un admin
    const existingAdmin = await User.findOne({ role: 'admin' });
    if (existingAdmin) {
      console.log('Ya existe un usuario administrador:', existingAdmin.email);
      return;
    }

    // Crear usuario administrador
    const hashedPassword = await bcrypt.hash('admin123', 12);
    
    const admin = await User.create({
      name: 'Administrador',
      email: 'admin@motogto.com',
      password: hashedPassword,
      role: 'admin',
      phone: '+52 33 0000 0000',
      address: 'Oficina Principal'
    });

    console.log('Usuario administrador creado exitosamente:');
    console.log('Email:', admin.email);
    console.log('Password: admin123');
    console.log('Role:', admin.role);

  } catch (error) {
    console.error('Error creando administrador:', error);
  } finally {
    await mongoose.disconnect();
    console.log('Desconectado de MongoDB');
  }
};

createAdmin();
