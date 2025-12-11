export const requireRole = (roleName) => {
  return (req, res, next) => {
    const roles = req.user?.roles || [];
    if (!roles.includes(roleName)) {
      return res.status(403).json({ message: `Se requiere el rol ${roleName}` });
    }
    next();
  };
};

//refugios
export const isAdmin = (req, res, next) => {
    console.log("JWT recibido en roleMiddleware:", req.user);

    // El token trae roles: ['admin']
    const roles = req.user.roles;

    if (!roles || !Array.isArray(roles)) {
        return res.status(403).json({ message: "Acceso denegado: usuario sin roles" });
    }

    if (!roles.includes("admin")) {
        return res.status(403).json({ message: "Acceso denegado: solo admin" });
    }

    next();
};


