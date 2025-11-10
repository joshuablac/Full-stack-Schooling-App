const path = require('path')
const multer = require('multer')

const storage = multer.diskStorage({
    destination: (req, res, cb) => {
        cb(null, 'uploads/')
    },
    filename: (req, file, cb) => {
        let ext = path.extname(file.originalname)
        cb(null, Date.now() + ext)
    }
})

const upload = multer({
    storage: storage,
    fileFilter: (req, file, cb) => {
        if (file.mimetype == 'application/pdf' || file.mimetype == 'application/msword' || file.mimetype == 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' ||file.mimetype == 'image/jpg') {
            cb(null, true)
        }
        else{
         console.log("only doc type file is supported")  
          cb(new Error("Only PDF, Word, or JPG files are supported"), false);
        }

    },
    limits:{
        fileSize:1024*1024*2
    }
})

module.exports = upload