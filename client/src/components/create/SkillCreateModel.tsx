import React, { useEffect } from "react";
// import type { Artwork } from "../../types/artwork";
import api from "../../api";
import type { Skill } from "../../types/skill";

interface SkillCreateModalProps{
    isOpen: boolean,
    onClose: () => void,
    onSave: (newSkill: Skill) => void,
}

const EMPTY_FORM = {
    _id: "",
    title: "", 
    description: "", 
    tags: [], 
    isVisible: false,
    icon: ""
}

export default function SkillCreateModal({isOpen, onClose, onSave}: SkillCreateModalProps){

    // const [artworkInput, setArtworkInput] = React.useState<Artwork>({ _id:"", title: "", description: "", imageUrl: "" , category: "", brand: "", tags: [], isFeatured: false});
    const [skillInput, setSkillInput] = React.useState<Skill>(EMPTY_FORM);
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
        setSkillInput((prev) => ({ ...prev, [name]: value}));
    }

    const handleAddTag = () => {
        setSkillInput((prev) => ({
            ...prev,
            tags: [...(prev.tags || []), ""]
        }))
    }

    const handleTagChange = (index: number, value: string) => {
        const updatedTags = [...skillInput.tags]
        updatedTags[index] = value;
        setSkillInput((prev) => ({...prev, tag: updatedTags}))
    }

    async function handleSubmit(e: React.SubmitEvent<HTMLFormElement>){
        e.preventDefault();

        setLoading(true);
        setFeedback(null);
        try{
            const { _id, ...dataToSend } = skillInput as any;
            const res = await api.post("skills", dataToSend);
            onSave(res.data ?? skillInput);
            setFeedback("success")
            // onClose();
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
                            <label htmlFor="title" className="font-bold">Titre *</label>
                            <input id="title" 
                                    name="title"
                                    value={skillInput.title || ""}
                                    required
                                    onChange={handleChange}
                                    className="w-full text-sm border-2 border-masabrown/20 bg-masabrown/15 focus:outline-2 focus:outline-masabrown p-1">
                            </input>
                        </div>

                        <div className="w-4/5 xs:w-3/5">
                            <label htmlFor="description" className="font-bold">Description *</label>
                            <input id="description" 
                                    name="description"
                                    value={skillInput.description || ""}
                                    required
                                    onChange={handleChange}
                                    className="w-full text-sm border-2 border-masabrown/20 bg-masabrown/15 focus:outline-2 focus:outline-masabrown p-1">
                            </input>
                        </div>

                        <div className="w-4/5 xs:w-3/5">
                            <div className="flex flex-row w-full items-center gap-2">
                                <label htmlFor="tag" className="font-bold">Tags </label>
                                <button onClick={handleAddTag}
                                        type="button"
                                        className="rounded-lg bg-masabrown/20 px-2 hover:bg-masabrown/30">
                                    +
                                </button>
                            </div>


                            <div className="flex flex-row overflow-x-auto no-scrollbar p-1 gap-2">
                            {skillInput.tags.map((tag, index) => (
                                <div key={index} className="flex flex-col items-center border-2 border-masabrown/10 rounded-sm p-1">
                                    <input id="tag" 
                                            name="tag"
                                            value={tag || ""}
                                            size={Math.max(tag ? tag.length : 1, 4)}
                                            onChange={(e) => handleTagChange(index, e.target.value)}
                                            className="text-center text-sm border-2 border-masabrown/20 bg-masabrown/15 focus:outline-2 focus:outline-masabrown p-1">
                                    </input>
                                    <button onClick={() => {
                                                const updatedTags = skillInput.tags.filter((_, i) => i !== index);
                                                setSkillInput(prev => ({ ...prev, tags: updatedTags }));
                                            }}
                                            type="button"
                                            className="text-masabrown hover:font-bold">
                                        ✕
                                    </button>
                                </div>
                                
                            ))}
                            </div>
                            
                        </div>

                        <div className="w-4/5 xs:w-3/5">
                            <input id="isVisible" 
                                    name="isVisible"
                                    type="checkbox"
                                    checked={!!skillInput.isVisible}
                                    onChange={handleChange}
                                    className="accent-masabrown p-1">
                            </input>
                            <label htmlFor="isVisible" className="font-bold"> Visible ?</label>
                        </div>

                        <div className="w-4/5 xs:w-3/5">
                            <label htmlFor="icon" className="font-bold">Icon </label>
                            <input id="icon" 
                                    name="icon"
                                    value={skillInput.icon || ""}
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
                        <p>Nouvelle capacité créé !</p>
                        <button onClick={() => {onClose(); setFeedback(null)}}
                                className="flex hover:bg-masabeige/80 bg-masabeige/50 mx-auto rounded-sm px-2">
                            Sortir
                        </button>
                    </div>
                )}
                {feedback === "error" && (
                    <div>
                        <p>La capacité ne s'est pas crée. Veuillez réessayer</p>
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