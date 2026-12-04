import multer from "multer"
const storage = multer.diskStorage(
    {
        destination:function(req,file,cb)
            {
                cb(null,"./public/temp")
            },
        filename:function(req,file,cb)
        {
            cb(null,file.originalname)
        }
    }
)
const upload = multer({storage:storage}) // iski jagah me const upload = multer({storage}) bhi likh skte h. agr hum andar storage na likhe toh diskstorage ki jagah memory me store kr skta h files ko  // hum idhar multer ke storage ko use kr rhe h jo ki multer.diskStorage() method se create hua h. aur ye storage object multer ke liye configuration ka kaam karega ki file kaha store hogi aur uska name kya hoga
export default upload;

