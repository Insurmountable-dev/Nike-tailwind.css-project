import { Schema, model, models } from "mongoose";

const userSchema = new Schema({
    firstName:{
        type:"String",
        required:true,
        trim:true
    },
    lastName:{
        type:"String",
        required:true,
        trim:true
    },
    email:{
        type:"String",
        required:true,
        lowercase:true,
        trim:true,
    },
    password:{
        type:"String",
        required:true,
        select:false,
    },
    role:{
        type:"String",
        enum:["admin", "customer"],
        default:"customer"
    },
    status:{
        type:"String",
        enum:["active", "inactive", "suspended"],
        default:"active"
    },
}, {timestamps:true});

const User = models.User || model("User", userSchema);

export default User;