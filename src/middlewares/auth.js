export const adminAuth = (req,res,next) => {

const tocken = "xyz"

isAuth = tocken === "xyz"

if(!isAuth) {

res.status(401).send("Unauthorized Access")


} else {

next()



}


}

module.exports = {adminAuth};
