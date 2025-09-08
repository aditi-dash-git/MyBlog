const mongoose=require('mongoose');
const {Schema,model} =mongoose;

const PostSchema= new Schema({
    title: String,
    summary: String,
    content: String,
    cover: String, // as the path to the image is a string
},{
    // extra parans
    timestamps: true,
});


const PostModel=model('Post',PostSchema);

 module.exports=PostModel;