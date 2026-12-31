import React from 'react';
import logoMasa from '../../assets/logos/logo.svg'
import type { Artwork } from '../../types/artwork';
import type { Skill } from '../../types/skill';
import type { Social } from '../../types/socials';
import ArtworkCreateModal from '../create/ArtworkCreateModel';
import SkillCreateModal from '../create/SkillCreateModel';
import { IoShareSocialSharp } from 'react-icons/io5';
import SocialCreateModal from '../create/SocialCreateModel';
import api from '../../api';
import SocialEditModal from '../edits/SocialEditModel';


export default function UpdateTab(){

    const [socialList, setSocialList] = React.useState<Social[]>([]);
    const [error, setError] = React.useState<string | null>(null);
    const [loading, setLoading] = React.useState<boolean>(true);
    const [isCreateArtworkOpen, setIsCreateArtworkOpen] = React.useState<boolean>(false);
    const [isCreateSkillOpen, setIsCreateSkillOpen] = React.useState<boolean>(false);
    const [isCreateSocialOpen, setIsCreateSocialOpen] = React.useState<boolean>(false);
    const [isEditSocialOpen, setIsEditSocialOpen] = React.useState<boolean>(false);
    const [isDeleteSocialPopUpOpen, setIsDeleteSocialPopUpOpen] = React.useState<boolean>(false);
    const [selectedSocial, setSeletedSocial] = React.useState<Social>();
    const [artworks, setArtworks] = React.useState<Artwork[]>([]);
    const [skill, setSkills] = React.useState<Skill[]>([]);
    const [social, setSocials] = React.useState<Social[]>([]);

    
    React.useEffect(() => {
        api.get('/socials')
            .then((res) => setSocialList(res.data))
            .catch((err) => setError(err))
            .finally(() => setLoading(false));
    }, [])

    const handleDeleteSocial = (id: string) => {
        try{
            api.delete(`socials/${id}`);
            setSocialList(prev => prev.filter(social => social._id !== id));
        } catch(err) {
            console.log("Ce réseau social ne s'est pas supprimé", err)
        }
    }

    return(
    
        <div className="flex flex-col my-4 gap-4
                        md:grid md:grid-cols-2 md:items-center md:gap-8"
        >

            {/* Add new artwork */}
            <div className="flex flex-col mx-auto p-2 bg-masabrown/20 gap-2 md:w-[80%] md:p-4">
                <p className="mx-auto text-masabrown/80 font-bold">
                    Ajouter une nouvelle oeuvre
                </p>

                <div className="w-[80%] mx-auto md:w-2/3">
                    <div className="flex flex-col w-full aspect-[8/10] md:aspect-[6/7] text-white bg-masabeige rounded-lg shadow-lg shadow-masabrown/50 p-2">
                        <img src={logoMasa} alt={"illustration_image"} 
                            loading="lazy" 
                            className="w-full aspect-[3/2] object-contain bg-masabrown/50 inset-shadow-sm/40 inset-shadow-masabrown"></img>

                        <div className="flex flex-col flex-1 gap-1 p-2">
                            <h1 className="font-bold text-masabrown md:text-xl"> Titre </h1>
                            <p className="text-masabrown text-sm text-justify md:flex-1 md:text-base sm:text-sm line-clamp-3"> Description de l'oeuvre</p>
                            <button 
                                onClick={() => setIsCreateArtworkOpen(true)}
                                className="bg-masabrown mx-auto hover:bg-masabrown/80 px-2 py-1">
                                Ajouter
                            </button>
                            <div className="flex mt-auto gap-2 ">
                                <p className="text-[0.5rem] italic text-masabrown/70 md:text-sm"> Tags </p>
                            </div>
                        </div> 
                    </div>
                </div>

                <ArtworkCreateModal isOpen={isCreateArtworkOpen} 
                                    onClose={() => setIsCreateArtworkOpen(false)} 
                                    onSave={(createdArtwork: Artwork) => {setArtworks((prev) => [createdArtwork, ...prev]);
                                    }}>                                    
                </ArtworkCreateModal>

            </div>

            {/* Add new skill */}
            <div className="flex flex-col h-full w-full mx-auto p-2 bg-masabrown/20 gap-2 md:w-[80%] md:p-4">
                <p className="mx-auto text-masabrown/80 font-bold">
                    Ajouter une nouvelle capacité
                </p>

                <div className="w-[80%] mx-auto md:w-2/3">
                    <div className="flex flex-col w-full aspect-[8/10] md:aspect-[6/7] text-white bg-masabeige rounded-lg shadow-lg shadow-masabrown/50 p-2">
                        
                        <div className="flex flex-col flex-1 gap-1 p-2">
                            <h1 className="font-bold text-masabrown md:text-xl"> Titre </h1>
                            <p className="text-masabrown text-sm text-justify md:flex-1 md:text-base sm:text-sm line-clamp-3"> Description de la capacité</p>
                            <button 
                                onClick={() => setIsCreateSkillOpen(true)}
                                className="bg-masabrown mt-auto mx-auto hover:bg-masabrown/80 px-2 py-1">
                                Ajouter
                            </button>
                            <div className="flex mt-auto gap-2 ">
                                <p className="text-[0.5rem] italic text-masabrown/70 md:text-sm"> Tags </p>
                            </div>
                        </div> 
                    </div>
                </div>

                <SkillCreateModal isOpen={isCreateSkillOpen} 
                                    onClose={() => setIsCreateSkillOpen(false)} 
                                    onSave={(createdSkill: Skill) => {setSkills((prev) => [createdSkill, ...prev]);
                                    }}>                                    
                </SkillCreateModal>

            </div>

            {/* Add new social */}
            <div className="flex flex-col h-full w-full mx-auto p-2 bg-masabrown/20 gap-2 md:w-[80%] md:p-4">
                <p className="mx-auto text-masabrown/80 font-bold">
                    Ajouter un réseau social
                </p>

                <div className="w-[80%] mx-auto md:w-2/3">
                    <div className="flex flex-col w-full aspect-[8/10] md:aspect-[6/7] text-white bg-masabeige rounded-lg shadow-lg shadow-masabrown/50 p-2">
                        
                        <div className="flex flex-col flex-1 gap-1 p-2">
                            <h1 className="flex flex-row items-center font-bold text-masabrown gap-2 md:text-xl"> 
                                <IoShareSocialSharp/>
                                <p>Plateforme </p>
                            </h1>
                            <p className="text-masabrown text-sm text-justify md:text-base sm:text-sm line-clamp-3"> Pseudo </p>
                            <p className="text-masabrown text-xs text-justify md:flex-1 md:text-base line-clamp-3"> Url </p>
                            <button 
                                onClick={() => setIsCreateSocialOpen(true)}
                                className="bg-masabrown mt-auto mx-auto hover:bg-masabrown/80 px-2 py-1">
                                Ajouter
                            </button>
                        </div> 
                    </div>
                </div>

                <SocialCreateModal isOpen={isCreateSocialOpen} 
                                    onClose={() => setIsCreateSocialOpen(false)} 
                                    onSave={(createdSocial: Social) => {setSocials((prev) => [createdSocial, ...prev]);
                                    }}>                                    
                </SocialCreateModal>

            </div>

            {/* Update new social */}
            {loading ? (
                    <p> loading </p>
                ) : error ? (
                    <p> error </p>
                ) : socialList ? (
                <div className="flex flex-col h-full w-full mx-auto p-2 bg-masabrown/20 gap-2 md:w-[80%] md:p-4">
                    <p className="mx-auto text-masabrown/80 font-bold">
                        Mes réseaux sociaux
                    </p>
                    
                    <div className="w-[80%] mx-auto md:w-2/3">
                        
                        <div 
                            className="flex flex-col w-full aspect-[8/10] md:aspect-[6/7] overflow-y-auto scrollbar-thumb-masabrown/50 text-white py-8 gap-6">
                            
                            {socialList.map((social) => (
                                <div key={social._id} className="flex flex-col flex-1 bg-masabeige rounded-lg shadow-lg shadow-masabrown/50 p-2">
                                    <h1 className="flex flex-row items-center font-bold text-masabrown gap-2 md:text-xl"> 
                                        <IoShareSocialSharp/>
                                        <p> {social.plateform} </p>
                                    </h1>
                                    <p className="text-masabrown text-sm text-justify md:text-base sm:text-sm line-clamp-3"> {social.pseudo} </p>
                                    <p className="text-masabrown text-xs text-justify md:flex-1 md:text-base line-clamp-3"> {social.url} </p>
                                    <div className='flex flex-row mx-auto gap-4 m-2'>
                                        <button 
                                            onClick={() => {setIsEditSocialOpen(true); setSeletedSocial(social)}}
                                            className="bg-masabrown hover:bg-masabrown/80 px-2 py-1">
                                            Modifier
                                        </button>
                                        <button
                                            onClick={() => setIsDeleteSocialPopUpOpen(true)}
                                            className="bg-masabrown hover:bg-masabrown/80 px-2 py-1">
                                            Supprimer
                                        </button>

                                        {isDeleteSocialPopUpOpen && (
                                            <div className="fixed inset-0 flex flex-col m-auto justify-center w-[90%] aspect-[5/3] bg-masabeige border-2 border-masabrown rounded-lg z-50 gap-2
                                                            md:w-[20%]">
                                                <p className="flex justify-center font-bold text-masabrown"> T'es sur de toi ? </p>
                                                <div className="flex flex-row justify-center text-masabeige gap-4">
                                                    <button onClick={() => {handleDeleteSocial(social._id) ; setIsDeleteSocialPopUpOpen(false)}}
                                                            className="bg-masabrown rounded-sm px-4 py-1 hover:bg-masabrown/70">
                                                        Oui
                                                    </button>
                                                    <button onClick={() => setIsDeleteSocialPopUpOpen(false)}
                                                            className="bg-masabrown rounded-sm px-4 py-1 hover:bg-masabrown/70">
                                                        Non 
                                                    </button>
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                </div> 
                            ))} 

                        </div>
                    </div>

                    <SocialEditModal isOpen={isEditSocialOpen} 
                                        currentSocial={selectedSocial}
                                        onClose={() => {setIsEditSocialOpen(false); setSeletedSocial(null)}} 
                                        onSave={(createdSocial: Social) => {setSocials((prev) => [createdSocial, ...prev]);
                                        }}>                                    
                    </SocialEditModal>

                    

                </div>
            ) : null }

        </div>
    )
}

