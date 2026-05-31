exports.authorizeRoles = (roles) => {
    return (req, res, next) => {
        if (!req.user || !roles.includes(req.user.perfil)) {
            return res.status(403).json({ message: 'Acesso negado para este perfil.' });
        }
        next();
    };
};
