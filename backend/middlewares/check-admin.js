// À placer après checkAuth : bloque tout ce qui n'est pas ADMIN
export default function checkAdmin(req, res, next) {
    if (req.user.role !== "ADMIN") return res.sendStatus(403);
    next();
}
