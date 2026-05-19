import jwt from 'jsonwebtoken';
import 'dotenv/config.js';

const verificarToken = (req, res, next) => {
    const authHeader = req.header('authorization');

    if (!authHeader)
        return res.status(401).json({msg: 'Acesso negado. Token não fornecido.'});

    const token = authHeader.split(' ')[1];

    if(!token)
        return res.status(401).json({msg: 'Acesso negado. Token não fornecido.'});

    console.log(token);
    try{
        const verified = jwt.verify(token, process.env.JWT_SECRET);

        req.user = verified;

        next();
    }
    catch(err){
        console.log(err);
        res.status(400).json({msg: 'Token inválido.'});
    }
};

export default verificarToken;
