import axios from "axios";

const CloudinaryVideo = async(video) => {
    const form = new FormData(video);
    form.append("file", video);
    form.append("upload_preset", "LearnFinity");
    form.append("clound_data", "ddg8yq2o6");
    form.append("resource_type", "video");

    try{
        if(!video){
            return null;
        }
        const cloudUrl = await axios.post("https://api.cloudinary.com/v1_1/learnfinity/image/upload", form);
        return cloudUrl.data.secure_url;
    }
    catch(error){
        console.log(error);
    }
}

export { CloudinaryVideo } ;