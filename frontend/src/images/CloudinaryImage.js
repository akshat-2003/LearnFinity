import axios from "axios";

const CloudinaryImage = async(image) => {
    const form = new FormData();
    form.append("file", image);
    form.append("upload_preset", "LearnFinity");
    form.append("clound_data", "ddg8yq2o6");

    try{
        if(!image){
            return null
        }
        const cloudUrl = await axios.post("https://api.cloudinary.com/v1_1/ddg8yq2o6/image/upload", form);
        return cloudUrl.data.secure_url;
    }
    catch(error){
        console.log(error);
    }
}

export { CloudinaryImage } 
