import mongoose,{Schema} from "mongoose"
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"
const userSchema = new Schema({
    username:
    {
        type:String,
        required:true,
        unique:true,
        lowercase:true,
        trim:true,
        index:true
    },
    fullname:
    {
        type:String,
        required:true,
        unique:true,
        trim:true,
    },
    email:
    {
        type:String,
        unique:true,
        required:true,
        trim:true
    },
   avatar:{
    url: {
        type: String
    },
    public_id: {
        type: String
    }
    },
    coverImage:
    { 
        url:{
        type: String
           },
       public_id:{
        type: String
         }
    },
    password:
    {
        type:String,
        required:[true,"password is required"]
    },
    refreshToken:
    {
        type:String
    },
    watchHistory:
    [
        {
            type:Schema.Types.ObjectId,
            ref:"Video"
        }
    ]
},
{
    timestamps:true
})
userSchema.pre(save,async function()
{
    if(!this.isModified(password))
    {
        return;
    }
   this.password = await bcrypt.hash(this.password,10)
}) // modern mongoose mein agr async await lga h to next() ki jrurat nhi h kyunki jaise hi async function complete hoga next() automatic call ho jyega
 // idhar user document save hone se pehele async function call hoga jo ki password ko hash karke save karega
userSchema.methods.ispasswordCorrect = async function(password){
    return await bcrypt.compare(password,this.password)
}

userSchema.methods.generateAccessToken = function()
{// jwt.sign() method is used to generate a token. It takes three arguments: the payload, the secret key, and an options object. The payload is an object that contains the data that you want to include in the token. The secret key is a string that is used to sign the token. The options object can contain various options, such as the expiration time of the token.
    return jwt.sign(
        {//payload
            _id:this._id,
            username:this.username,
            fullname:this.fullname,
            email:this.email
        }, 
        process.env.ACCESS_TOKEN_SECRET,//secret key
        {
           expiresIn:process.env.ACCESS_TOKEN_EXPIRY // options 
        }
    )
}
userSchema.methods.generateRefreshToken = function() // ye dono methods synchronous h isliye async await ki jrurat nhi h
{
    return jwt.sign(
    {
      _id:this._id,
    },
   process.env.REFRESH_TOKEN_SECRET,
   {
    expiresIn:process.env.REFRESH_TOKEN_EXPIRY
   })
}

export const User = mongoose.model("User",userSchema)