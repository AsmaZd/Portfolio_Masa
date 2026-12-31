import React, { useEffect } from "react";
import type { Artwork } from "../../types/artwork";
import api from "../../api";
import type { Message } from "../../types/message";

interface MessageEditModalProps{
    isOpen: boolean;
    currentMessage: Message;
    onClose: () => void;
    onSave: (newMessages: Message) => void;
}

export default function MessageEditModal({isOpen, currentMessage, onClose, onSave}: MessageEditModalProps){

    const [messageInput, setMessageInput] = React.useState<Message>(currentMessage || { _id:"", name: "", email: "", content: "" , isRead: false});
    // const [tagsInput, setTagsInput] = React.useState(currentArtwork.tags);
    const [loading, setLoading] = React.useState<boolean>(false);

    // console.log(artworkInput)
    // console.log(currentArtwork)

    useEffect(() => {
        console.log("yo")
        if(isOpen){
            setMessageInput(currentMessage)
        }
    }, [isOpen, currentMessage])

    if(!isOpen){
        return null;
    }

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement >
    ) => {
        const target = e.target as HTMLInputElement;  
        const {name, type, value} = target; 
        
        const fieldValue = type === "checkbox" ? target.checked : value;
        setMessageInput((prev) => ({...prev, [name]: fieldValue}))
    }

    async function handleSubmit(e: React.SubmitEvent<HTMLFormElement>){
        e.preventDefault();

        setLoading(true);
        try{
            const { _id, name, email, content, createdAt, updatedAt, __v, ...dataToSend } = messageInput as any;
            // const dataToSend = messageInput.map(({ _id, createdAt, updatedAt, __v, ...rest} : any) => rest);
            await api.patch(`/messages/${messageInput._id}`, dataToSend);
            onSave(messageInput);
            onClose();
        } catch (err){
            console.error("erreur de sauvegarde: ", err.response?.data)
        } finally{
            setLoading(false);
        }
    }

    return(
        <div className="fixed inset-0 flex flex-col items-center justify-center mx-auto md:w-1/2 bg-masabrown/50 gap-2 z-50"> 
            <h1 className="text-masabeige font-bold"> Modifier le contenu: </h1>

            <form onSubmit={handleSubmit} className="flex flex-col max-h-[80%] items-center w-[90%] xs:w-2/3 rounded-lg text-masabrown p-2 gap-2 bg-masabeige 
                                overflow-hidden overflow-y-auto scrollbar-thumb-masabrown/50
                                md:w-1/2 md:p-4 d:gap-4">

                    <div className="flex flex-col items-center w-full border-white pb-2 border-b-2 gap-2">
                    <   div className="w-4/5 xs:w-3/5">
                            <input id="isRead" 
                                    name="isRead"
                                    type="checkbox"
                                    checked={!!messageInput.isRead}
                                    onChange={handleChange}
                                    className="accent-masabrown p-1">
                            </input>
                            <label htmlFor="isRead" className="font-bold"> Lu ?</label>
                        </div>
                        
                    </div>

                <div className="flex flex-row gap-4">
                    <button type="submit" 
                            disabled={loading} 
                            className="bg-masabrown rounded-sm px-4 py-1 text-masabeige hover:bg-masabrown/50">
                        Envoyer
                    </button>
                    <button type ="button"
                            onClick={onClose}
                            className="bg-masabrown rounded-sm px-4 py-1 text-masabeige hover:bg-masabrown/50">
                        Annuler 
                    </button>
                </div>

            </form>


        </div>
    )
}