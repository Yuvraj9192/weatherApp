import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    name : {type : String, required: true},

    userMail: {
        type: String,
        unique: true,
        required: true
    },

    userPass: { type : String, required: true},

    refreshToken: {type: String}
});

export default mongoose.model("User", userSchema);
