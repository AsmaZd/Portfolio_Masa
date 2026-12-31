import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useEffect } from "react";
import React from "react";
import api from "../api";
import type { User } from "../types/user";
import logoMasa from '../assets/logos/logo.svg'

import { FaStar } from "react-icons/fa";
import { FaPen } from "react-icons/fa6";
import { FaPowerOff } from "react-icons/fa";
import { IoShareSocialSharp } from "react-icons/io5";
import Card from "../components/cards/Card";
import ArtworkCreateModal from "../components/create/ArtworkCreateModel";
import type { Artwork } from "../types/artwork";
import type { Skill } from "../types/skill";
import SkillCreateModal from "../components/create/SkillCreateModel";
import type { Social } from "../types/socials";
import SocialCreateModal from "../components/create/SocialCreateModel";

enum DashboardCategory{
    UPDATE = "update",
    MESSAGE = "message",
    STAT = "stat"
}

export default function Admin(){
    // const [isOpenSideBar, setIsOpenSideBar] = React.useState<boolean>(false)
    // const [users, setUsers] = React.useState<User>();
    // const [loading, setLoading] = React.useState<boolean>(true);
    // const [error, setError] = React.useState<string | null>(null);
    const [dashboardCategory, setDashboardCategory] = React.useState<DashboardCategory>(DashboardCategory.UPDATE)
    const [isCreateArtworkOpen, setIsCreateArtworkOpen] = React.useState<boolean>(false);
    const [isCreateSkillOpen, setIsCreateSkillOpen] = React.useState<boolean>(false);
    const [isCreateSocialOpen, setIsCreateSocialOpen] = React.useState<boolean>(false);
    const [artworks, setArtworks] = React.useState<Artwork[]>([]);
    const [skill, setSkills] = React.useState<Skill[]>([]);
    const [social, setSocials] = React.useState<Social[]>([]);
    const [feedback, setFeedback] = React.useState<"success" | "error" | null>(null)



    const {user, logout, checkingAuth} = useAuth();
    const navigate = useNavigate();

    useEffect(() => {
        if(!checkingAuth && !user){
            navigate('/')
        }
    }, [user, checkingAuth, navigate]);

    // React.useEffect(() => {
    //     api.get('/auth/me')
    //         .then((res) => setUsers(res.data))
    //         .catch((err) => setError(err))
    //         .finally(() => setLoading(false));
    // }, [])

    if (checkingAuth) {
        return <p className="text-center mt-10">Chargement de l'espace admin...</p>;
    }

    if (!user){
        return null;
    }

    const DashboardButtons = (

        <div className="flex flex-row mx-auto gap-2
                        md:flex md:flex-col md:items-center md:m-auto md:gap-10"
        >
            <button className={`hover:text-masabrown hover:font-bold
                                ${dashboardCategory == "update" ? 'font-bold' : ''}`
                            }
                    onClick={() => setDashboardCategory(DashboardCategory.UPDATE)}
                    aria-label="Update"
            >
                Modifications
            </button>

            <button className={`hover:text-masabrown hover:font-bold
                                ${dashboardCategory == "message" ? 'font-bold' : ''}`
                            }
                    onClick={() => setDashboardCategory(DashboardCategory.MESSAGE)}
                    aria-label="Message"
            >
                Messages
            </button>

            <button className={`hover:text-masabrown hover:font-bold
                                ${dashboardCategory == "stat" ? 'font-bold' : ''}`
                            }
                    onClick={() => setDashboardCategory(DashboardCategory.STAT)}
                    aria-label="Stat"
            >
                Statistiques
            </button>
        </div>

    )
    
    return (
        <div className="md:pt-16 md:p-0 md:flex md:flex-row md:min-h-dvh md:items-stretch py-14 px-2">

            {/* Desktop sidebar */}
            <aside className="hidden md:flex md:flex-col md:sticky md:self-start md:top-16 md:shrink-0 md:w-1/5 md:h-[calc(100dvh-4rem)] md:text-masabrown md:bg-masabeige">
                <p className="flex mx-auto font-bold text-masabrown/50 py-2">
                    Menu
                </p>
                <hr className="w-[70%] mx-auto text-masabrown/0 bg-masabrown/50 h-1"></hr>

                {/* Boutons */}
                <div className="flex flex-col items-center m-auto">
                    {/* yo side */}
                    {/* {dashboardCategory} */}

                    {DashboardButtons}

                </div>
            </aside>
           
           {/* Main space */}
            <div className="flex flex-col flex-1 min-w-0 gap-4 md:mx-2">

                {/* user informations */}
                <div className="bg-masabrown/70 text-yellow-950 rounded-lg p-2 md:w-3/4 md:mx-auto md:mt-6">

                    <div className="grid grid-cols-7 w-full px-2 py-2 gap-2 md:gap-10">
                        <img src={logoMasa} alt={"photo de profil"}
                            className="col-span-2 aspect-square rounded-full bg-masabrown"
                            >
                        </img>

                        <div className="col-span-4 flex-col text-xs md:text-base md:my-auto">
                            <div className="flex flex-row gap-2">
                                <p className="text-sm font-bold md:text-xl">{user.username}</p>
                                <button>
                                    <FaPen/> 
                                    
                                </button>
                    

                            </div>
                            <p>{user.email}</p>
                        </div>

                        {/* Disconnection */}
                        <button
                            onClick={async () => {
                                await logout();
                                navigate('/admin/login');
                            }}
                            className="flex justify-end text-xs md:text-lg"
                            >
                            <p className="h-[10%] hover:text-masabeige"><FaPowerOff/></p>
                        </button>

                    </div>

                    <div className="flex flex-row text-xs gap-2 md:text-sm">
                        <p className="flex flex-1 items-center"> <FaStar/> {user.role}</p>

                        <p> Crée le: 12/23/32</p>
                    </div>                    
                </div>


                {/* Mobile sidebar */}
                <div className="flex flex-row overflow-x-auto no-scrollbar items-center border-y-1 border-masabeige text-xs text-masabrown/80 p-1 gap-2 
                        md:hidden"
                >
                    {DashboardButtons}
                </div>

                {/* Dashboard content */}
                <div className="">

                    {/* Update */}
                    {dashboardCategory === DashboardCategory.UPDATE && (
                        <div className="flex flex-col bg-red-100 gap-4
                                        md:grid md:grid-cols-2 md:items-center md:gap-10"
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
                                            className="w-full aspect-[6/5] object-contain bg-masabrown/50 inset-shadow-sm/40 inset-shadow-masabrown"></img>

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
                                    Réseaux sociaux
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
                            <div className="flex flex-col h-full w-full mx-auto p-2 bg-masabrown/20 gap-2 md:w-[80%] md:p-4">
                                <p className="mx-auto text-masabrown/80 font-bold">
                                    Mes réseaux sociaux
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
                        </div>
                    )}

                    {/* Messages */}
                    {dashboardCategory === DashboardCategory.MESSAGE && (
                        <div>
                            yo c'est message
                        </div>
                    )}

                    {/* Stat */}
                    {dashboardCategory === DashboardCategory.STAT && (
                        <div>
                            stat hehe
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}