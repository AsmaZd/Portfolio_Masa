import React from "react";
import api from "../api";
import { NavLink } from "react-router";
import { FaInstagram, FaTiktok } from "react-icons/fa6";
import type { Social } from "../types/socials";
import type { Artwork } from "../types/artwork";
import type { Homepage } from "../types/homepage";
import Card from "../components/cards/Card";
import masa from '../assets/logos/logo.svg'
import Gallery from "./gallery/Gallery";
import { useAuth } from "../context/AuthContext";
import HeroEditModal from "../components/edits/HeroEditModel";


const SOCIAL_ICONS: Record<string, React.ReactNode> = {
    instagram: <FaInstagram/>,
    tiktok: <FaTiktok/>
}

export default function Home(){
    const {user} = useAuth();

    const [isHeroModalOpen, setIsHeroModalOpen] = React.useState<boolean>(false);

    const [homepage, setHomepage] = React.useState<Homepage | null>(null);
    const [loading, setLoading] = React.useState<boolean>(true);
    const [error, setError] = React.useState<string | null>(null);

    React.useEffect(() => {
        api.get('/homepage')
            .then((res) => setHomepage(res.data))
            .catch(() => setError("Impossible de charger homepage"))
            .finally(() => setLoading(false));
    }, []);

    // filter artwork is featured ?

    return(

        <div className="md:pt-20 pt-14 px-2 ">


            { loading ? (
                <p> loading </p>
            ) : error ? (
                <p> error </p>
            ) : homepage ? (

                <div className="flex flex-col text-masabrown text-sm gap-5">
                    {/* hero */}
                    <div>
                        <section className="">
                        <div>
                            <h1 className="text-xl font-extrabold">{homepage.heroTitle}</h1>
                            <div className="flex items-center gap-4" >
                                <img src={"./.." + homepage.heroImage} alt="Image"></img>
                                <p className="text-justify">{homepage.heroSubtitle}</p>
                            </div>
                        </div>

                        {user && (
                                <button onClick={() => {isHeroModalOpen ? setIsHeroModalOpen(false) : setIsHeroModalOpen(true)}}
                                        className="bg-masabrown/80 text-masabeige rounded-sm my-2 p-1 hover:bg-masabrown">
                                    {isHeroModalOpen ? "Modification en cours..." : "Modifier"}
                                </button>
                        )}
                        </section>

                        <HeroEditModal isOpen={isHeroModalOpen} 
                                        currentHomepage={homepage} 
                                        onClose={() => setIsHeroModalOpen(false)}
                                        onSave={(updatedHomepage: Homepage) => {
                                            setHomepage(updatedHomepage)
                                }}>
                            
                        </HeroEditModal>
                    </div>

                    {/* artworks */}
                    <div className="flex flex-col gap-4">
                        <NavLink to={'/galerie'} className="font-bold text-lg"> Galerie: </NavLink>
                        <div className="flex flex-row overflow-x-auto no-scrollbar py-6 w-full gap-10">
                            {homepage.featuredArtwork.map((artwork) => (
                                <div key={artwork._id} className="w-4/5 shrink-0 md:w-1/5 xs:w-2/5">
                                    <Card 
                                        title={artwork.title} 
                                        description={artwork.description} 
                                        image={masa} 
                                        tags={artwork.tags}
                                    />
                                </div>

                            ))}
                        </div>
                    </div>

                    {/* jeu */}
                    <div className="my-2">
                        <NavLink to={'/jeu'}>
                            <hr className="w-full h-1 my-4 bg-masabrown md:my-10"/>
                        </NavLink>
                    </div>

                    {/* reseaux sociaux */}
                    <div>
                        <h1 className="font-bold"> Réseaux sociaux:</h1>
                        <div className="flex flex-col gap-2 md:flex-row md:justify-center md:gap-10">
                            {homepage.socials.map((social) => (
                                <div key={social._id} className="flex flex-col">
                                    <a 
                                        key={social._id}
                                        href={social.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center hover:text-masabrown/50 gap-2">
                                    {SOCIAL_ICONS[social.plateform.toLowerCase()] ?? social.plateform }
                                    {social.pseudo}
                                    </a>
                                    <p>description</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
                
            ) : null }
        </div>

    )
}