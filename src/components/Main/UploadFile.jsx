import React, { useCallback, useState, useEffect, useRef } from "react";
import { useDropzone } from "react-dropzone";
// import { endpoint } from "@/src/config";
// import Button from "./Button";
import Styles from "./Styles/ImageUpload..module.css";
import { apiUrl } from "../../commons/inFormTypes";
import axios from "axios";
// import { Typography } from '@mui/material';

const UploadFile = (props) => {
    const [previewUrl, setPreviewUrl] = useState(props.prev);
    // console.log(2222222);
    // console.log(props.prev);
    const [file, setFile] = useState();
    const [imageClick, setImageClick] = useState(false);
    const filePickerRef = useRef();

    useEffect(() => {
        setPreviewUrl(props.prev);
    }, [props.prev]);

    useEffect(() => {
        if (previewUrl) {
            if (props.checkUrl) {
                props.checkUrl(previewUrl.includes("undefined"));
            }
        }
    }, [previewUrl]);

    useEffect(() => {
        if (props.deleteImage === true) {
            setPreviewUrl("undefined");
        }
    }, [props.deleteImage]);

    useEffect(() => {
        if (!file) {
            return;
        }
        setPreviewUrl(props.prev);
        const fileReader = new FileReader();
        fileReader.onload = () => {
            setPreviewUrl(fileReader.result);
        };
        fileReader.readAsDataURL(file);
    }, [file]);
    const onDrop = useCallback(async (acceptedFiles) => {
        const formData = new FormData();
        console.log(acceptedFiles[0].name.split('.')[1])
        // formData.append(
        //   "operations",
        //   '{ "query": "mutation ($file: Upload!,$imageAlt:String!) { createImage(image:{file: $file, alt:$imageAlt}) { id , url,alt } }", "variables": { "file": null ,"imageAlt":"imageAlt"} }'
        // );
        // formData.append("map", '{ "0": ["variables.file"]}');
        // formData.append("0", acceptedFiles[0]);

        // fetch(apiUrl+"Organizations/PostSingleFile", {
        //   method: "POST",
        //   body: formData,
        //   redirect: "follow",
        // },{
        //     headers: {
        //     "Content-Type": "multipart/form-data",
        //   },
        // })
        //   .then((result) => result.json())
        //   .then((data) => {
        //     console.log("FormData", data);
        //     console.log(data?.data?.createImage);
        //     props.img(data?.data?.createImage?.id);
        //   });
        if (acceptedFiles[0].size < 1000001) {
            // if (acceptedFiles[0].name.split('.')[1] == "pdf") {
            setFile(acceptedFiles[0]);
            console.log(acceptedFiles[0])
            formData.append("FileDetails", acceptedFiles[0]);
            if (props.type) {
                formData.append("Type", props.type);

            }
            // formData.append("FileTypeId", props.FileTypeID);
            // formData.append("OrganizationId", props.OrganizationID);

            const dataFile = await axios.post(apiUrl + "file/UploadFile", formData, {
                //  const dataFile= await axios.post("https://api.amirhosseinmofid.ir/api/Organizations/UploadPhoto", formData, {
                headers: {
                    "Content-Type": "multipart/form-data",
                    // "Authorization": "Bearer " + props.token,
                }
                ,
            });
            if (dataFile?.status == 200 || dataFile?.status == 204 || dataFile?.status == 201) {
                // const pieces = dataFile?.data?.split('/')
                console.log(999)
                console.log(dataFile?.data?.data)
                props.setFile(dataFile?.data?.data)
                alert("فایل با موفقیت آپلود شد")
                // props.setFiles(true)
            }
            else {
                alert("آپلود فایل با خطا شد")

            }

        }
        else {
            props.setTitle("حجم باید کمتر از ۵۰۰kb باشد")
            props.setOpen(true)

        }
    }, []);
    const { getRootProps, getInputProps, isDragActive } = useDropzone({
        onDrop,
    });

    useEffect(() => {
        if (props.editdetect && imageClick === true) {
            props.editdetect(false);
        }
    }, [previewUrl]);

    return (

        <>
            <div
                {...getRootProps()}
                className={`dropzone ${isDragActive && "isActive"} `}
            >
                <input {...getInputProps()} />
                {isDragActive ? (
                    <p>Drop the files here ...</p>
                ) : (
                    // <p>Drag 'n' drop some files here, or click to select files</p>
                    // <a  style={{
                    //   borderRadius:50,
                    //   marginBottom:10
                    // }}>choose file</a>
                    <div
                        className={`${Styles["image-upload__preview"]} bg-backGray cursor-pointer rounded-[5px] border-[1px] border-dashed border-darkGray ${props.small ? 'w-[380px] lg:w-full' : 'w-full'} h-[40px] sm:h-[65px]`}
                        style={{ display: 'flex', flexDirection: 'column' }}
                    // onClick={pickImageHandler}
                    >
                        {
                            !previewUrl ?
                                <div className="px-5  h-full  flex items-center justify-between">
                                    <svg width="18" height="21" viewBox="0 0 18 21" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M1 13.7044L1 17.3925C1 17.9514 1.21071 18.4875 1.58579 18.8827C1.96086 19.278 2.46957 19.5 3 19.5H15C15.5304 19.5 16.0391 19.278 16.4142 18.8827C16.7893 18.4875 17 17.9514 17 17.3925V13.7044M15 5L9.5 1L4 5" stroke="#33658A" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                                        <line x1="9.5" y1="1.5" x2="9.5" y2="15.5" stroke="#33658A" />
                                    </svg>
                                    <div className="flex items-center">


                                        <p className="font-IRANYekanMedium text-[14px] text-black mr-4">فایل خود را انتخاب کنید</p>
                                        <p className="font-IRANYekanMedium text-[12px] text-darkGray mr-2">(فرمت قابل قبول jpg,Pdf,png)</p>

                                    </div>
                                </div>

                                :
                                null
                        }


                        {previewUrl && !previewUrl.includes("undefined") && (
                            <>
                                {/* <img
                src={previewUrl}
                alt="Preview"
                style={props.userImageStyle}
                onClick={() => setImageClick(true)}
              /> */}
                                <p className="py-1 px-4 font-IRANYekanBold">{file?.name}</p>
                            </>
                        )}
                        {!previewUrl && (
                            <div className={`${Styles.imageU}`}>
                                <i
                                    class="fa fa-picture-o"
                                    aria-hidden="true"
                                    style={{ color: "#808080", fontSize: 40 }}
                                ></i>
                                {/* <br />
                <p
                  style={{
                    color: "#808080",
                    fontSize: 13,
                    fontFamily: "medium",
                  }}
                >
                  Upload thumbnail
                </p> */}
                            </div>
                        )}
                    </div>
                )}
            </div>
        </>

    );
};
export default UploadFile;