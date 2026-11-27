import axiosServices from "../api/axiosServices";

export const addResumeAPI = async(reqBody)=>{
    return await axiosServices('POST','/resumes',reqBody)
}
export const displayResume = async()=>{
    return await axiosServices('GET','/resumes',{})
}
export const deleteResumeAPI = async(id)=>{
    return await axiosServices('DELETE',`/resumes/${id}`,{})
}
export const viewResumeAPI = async(id)=>{
    return await axiosServices('GET',`/resumes/${id}`,{})
}
export const editResumeAPI = async(id,reqBody)=>{
    return await axiosServices('PUT',`/resumes/${id}`,reqBody)
}
export const downloadResumeAPI = async(reqBody)=>{
    return await axiosServices('POST','/history',reqBody)
}
export const displayDownloads = async()=>{
    return await axiosServices('GET','/history',{})
}
export const uploadToCloudinary = async(imgData)=>{
    const formData = new FormData ()
    formData.append("file",imgData)
    formData.append(
        "upload_preset",
        "resume_builder"
    )
    const response = await fetch('https://api.cloudinary.com/v1_1/bzjqqqyf/image/upload',
        {method:'POST',
        body:formData
        })
    const result = await response.json()
    return result
}