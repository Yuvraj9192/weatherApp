import bcrypt from "bcrypt";


const genPass = async(pass, saltRound) => {
    
    const password = await bcrypt.hash(pass, saltRound);
    return password;

}


export default genPass;