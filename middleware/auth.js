const jwt=require("jsonwebtoken");
const SECRET_KEY="mysecretkey";
module.exports=function(req,rees,next){
    const authHeader=req.headers["authorization"];

    if(!authHeader){
        return res.status(403).json({
            message:"Token required"
        });
        try{
            const token=authHeader.split(" ")[1];
            const decorded=jwt.verify(token,SECRET_KEY);
            req.user=decorded;
            next();

        }
        catch(err){
            return res.status(401).json({
                message:"Invalid token"
            });
        }
    }
}       