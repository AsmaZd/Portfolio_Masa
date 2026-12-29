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


export default function Admin(){
    // const [isOpenSideBar, setIsOpenSideBar] = React.useState<boolean>(false)
    // const [users, setUsers] = React.useState<User>();
    // const [loading, setLoading] = React.useState<boolean>(true);
    // const [error, setError] = React.useState<string | null>(null);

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
    
    return (
        <div className="md:pt-16 md:p-0 md:flex md:flex-row md:gap-2 py-14 px-2">
            <aside className="flex md:sticky md:top-0 md:left-0 md:w-full md:h-[calc(100dvh-4rem)] md:max-h-[calc(100dvh-4rem)] md:bg-blue-200">
                <div className="hidden md:flex md:bg-green md:text-black">
                    <p>yo side</p>

                </div>

                    {/* <button className="flex justify-end hover:text-masabeige/70 md:hidden"
                            onClick={() => setIsOpenSideBar(true)}
                            aria-label="Menu"
                    >
                        ☰
                    </button> */}
            </aside>
           
            <div className="flex flex-col gap-2">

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

                        {/* Deconnection */}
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
                        {/* <div> */}
                        <p className="flex flex-1 items-center"> <FaStar/> {user.role}</p>
                        {/* </div> */}

                        <p> Crée le: 12/23/32</p>
                    </div>

                    {/* ) : null }  */}
                    
                </div>


                admin


                {/* <button
                    onClick={async () => {
                        await logout();
                        navigate('/admin/login');
                    }}
                    className="bg-masabrown hover:bg-masabrown/50 text-white px-4 py-2 rounded text-sm"
                    >
                    Se déconnecter
                </button> */}
            </div>
        </div>
    )
}