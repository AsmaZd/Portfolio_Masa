import React, { useEffect } from "react";
// import type { Artwork } from "../../types/artwork";
import api from "../../api";
import type { Social } from "../../types/socials";
// import type { Skill } from "../../types/skill";

interface SocialCreateModalProps{
    isOpen: boolean,
    onClose: () => void,
    onSave: (newSocial: Social) => void,
}

const EMPTY_FORM = {
    _id: "",
    plateform: "", 
    logo: "", 
    pseudo: "", 
    url: "",
}

export default function SocialCreateModal({isOpen, onClose, onSave}: SocialCreateModalProps){

    // const [artworkInput, setArtworkInput] = React.useState<Artwork>({ _id:"", title: "", description: "", imageUrl: "" , category: "", brand: "", tags: [], isFeatured: false});
    const [socialInput, setSocialInput] = React.useState<Social>(EMPTY_FORM);
    const [loading, setLoading] = React.useState<boolean>(false);
    const [sending, setSending] = React.useState(false);
    const [feedback, setFeedback] = React.useState<"success" | "error" | null>(null)



    if(!isOpen){
        return null;
    }

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        const {name, value} = e.target;
        setSocialInput((prev) => ({ ...prev, [name]: value}));
    }

    async function handleSubmit(e: React.SubmitEvent<HTMLFormElement>){
        e.preventDefault();

        setLoading(true);
        setFeedback(null);
        try{
            const { _id, ...dataToSend } = socialInput as any;
            const res = await api.post("socials", dataToSend);
            onSave(res.data ?? socialInput);
            setFeedback("success")
        } catch(err) {
            console.error("erreur de sauvegarde: ", err.response?.data)
            setFeedback("error")
        } finally {
            setLoading(false);
        }
    }

    return(
        <div className="fixed inset-0 flex flex-col items-center justify-center mx-auto md:w-1/2 bg-masabrown/50 gap-2 z-50"> 
            <h1 className="text-masabeige font-bold"> Modifier le contenu: </h1>

            <form onSubmit={handleSubmit} className="flex flex-col max-h-[80%] items-center w-[90%] xs:w-2/3 rounded-lg text-masabrown p-2 gap-2 bg-masabeige 
                                overflow-hidden overflow-y-auto scrollbar-thumb-masabrown/50
                                md:w-1/2 md:p-4 d:gap-4">

                {/* {artworkInput.map((artwork, index) => ( */}
                    <div className="flex flex-col items-center w-full border-white pb-2 border-b-2 gap-2">
                        <div className="w-4/5 xs:w-3/5">
                            <label htmlFor="plateform" className="font-bold">Plateform *</label>
                            <input id="plateform" 
                                    name="plateform"
                                    value={socialInput.plateform || ""}
                                    required
                                    onChange={handleChange}
                                    className="w-full text-sm border-2 border-masabrown/20 bg-masabrown/15 focus:outline-2 focus:outline-masabrown p-1">
                            </input>
                        </div>

                        <div className="w-4/5 xs:w-3/5">
                            <label htmlFor="logo" className="font-bold">Logo </label>
                            <input id="logo" 
                                    name="logo"
                                    value={socialInput.logo || ""}
                                    onChange={handleChange}
                                    className="w-full text-sm border-2 border-masabrown/20 bg-masabrown/15 focus:outline-2 focus:outline-masabrown p-1">
                            </input>
                        </div>

                        <div className="w-4/5 xs:w-3/5">
                            <label htmlFor="pseudo" className="font-bold">Pseudo </label>
                            <input id="pseudo" 
                                    name="pseudo"
                                    value={socialInput.pseudo || ""}
                                    onChange={handleChange}
                                    className="w-full text-sm border-2 border-masabrown/20 bg-masabrown/15 focus:outline-2 focus:outline-masabrown p-1">
                            </input>
                        </div>

                        <div className="w-4/5 xs:w-3/5">
                            <label htmlFor="url" className="font-bold">Url * </label>
                            <input id="url" 
                                    name="url"
                                    value={socialInput.url || ""}
                                    required
                                    onChange={handleChange}
                                    className="w-full text-sm border-2 border-masabrown/20 bg-masabrown/15 focus:outline-2 focus:outline-masabrown p-1">
                            </input>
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


             {/* feedback */}
             <div className="text-masabrown text-xs">
                {feedback === "success" && (
                    <div>
                        <p>Nouveau réseau social créé !</p>
                        <button onClick={() => {onClose(); setFeedback(null)}}
                                className="flex hover:bg-masabeige/80 bg-masabeige/50 mx-auto rounded-sm px-2">
                            Sortir
                        </button>
                    </div>
                )}
                {feedback === "error" && (
                    <div>
                        <p>Le réseau social ne s'est pas crée. Veuillez réessayer</p>
                        <button onClick={() => {onClose(); setFeedback(null)}}
                                className="flex hover:bg-masabeige/80 bg-masabeige/50 mx-auto rounded-sm px-2">
                            Sortir
                        </button>
                    </div>
                )}
            </div>                     


        </div>
    )

}