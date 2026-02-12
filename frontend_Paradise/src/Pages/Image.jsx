import { useState } from "react";
import API from "../api";

export default function ImageUpload(){

  const [file,setFile] = useState(null);

  const upload = async ()=>{
    const fd = new FormData();
    fd.append("image",file);

    await API.post("/images/upload",fd);
    alert("Uploaded");
  };

  return(
    <div>
      <h2>Upload Image</h2>
      <input type="file" onChange={e=>setFile(e.target.files[0])}/>
      <button onClick={upload}>Upload</button>
    </div>
  );
}
