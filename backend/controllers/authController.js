import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';
dotenv.config();

import { User } from '../models/User.js';
import { Role } from '../models/Role.js';
import { UserRole } from '../models/UserRole.js';

const SALT_ROUNDS = 10;
const JWT_SECRET = process.env.JWT_SECRET || 'secret';
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || '8h';

export const register = async (req, res) => {
  try {
    const {
      nombre,
      apellido,
      correo,
      telefono,
      documento,
      direccion,
      contraseña
    } = req.body;

    if (!nombre || !correo || !contraseña) {
      return res.status(400).json({ message: 'nombre, correo y contraseña son obligatorios' });
    }

    const existing = await User.findByEmail(correo);
    if (existing) return res.status(409).json({ message: 'Correo ya registrado' });

    const hashed = await bcrypt.hash(contraseña, SALT_ROUNDS);
    const newUser = await User.create({
      nombre,
      apellido,
      correo,
      telefono,
      documento,
      direccion,
      contraseña: hashed,
      activo: true
    });

    // Rol por defecto: adoptante
    const defaultRole = await Role.findByName('adoptante');
    if (defaultRole) {
      await UserRole.assignRole(newUser.id_usuario, defaultRole.id_rol);
    }

    return res.status(201).json({
      message: 'Usuario creado',
      user: {
        id: newUser.id_usuario,
        nombre,
        correo
      }
    });

  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Error del servidor', error: err.message });
  }
};

export const login = async (req, res) => {
  try {
    const { correo, contraseña } = req.body;
    if (!correo || !contraseña)
      return res.status(400).json({ message: 'correo y contraseña son obligatorios' });

    const user = await User.findByEmail(correo);
    if (!user) return res.status(401).json({ message: 'Credenciales inválidas' });

    const match = await bcrypt.compare(contraseña, user.contraseña);
    if (!match) return res.status(401).json({ message: 'Credenciales inválidas' });

    // Obtener roles del usuario
    const roles = await UserRole.getRolesForUser(user.id_usuario);
    const roleNames = roles.map(r => r.nombre);

    // Rol principal (primer rol)
    const rolPrincipal = roleNames[0];

    const payload = {
      sub: user.id_usuario,
      nombre: user.nombre,
      correo: user.correo,
      roles: roleNames
    };

    const token = jwt.sign(payload, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN });

    return res.json({
      message: 'Autenticado',
      token,
      rol: rolPrincipal,
      roles: roleNames,
      user: {
        id: user.id_usuario,
        nombre: user.nombre,
        correo: user.correo
      }
    });

  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Error del servidor', error: err.message });
  }
};
