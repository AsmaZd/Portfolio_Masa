import React from "react";
import api from "../../api";

export default function StatTab(){

    //TEMP
    const [artworksCount, setArtworksCount] = React.useState<number>(0);
    const [messagesCount, setMessagesCount] = React.useState<number>(0);


    //TEMP
    React.useEffect(() => {
    api.get("artworks/")
        .then((res) => setArtworksCount(res.data.length))
        .catch((err) => console.error(err));
    }, []);  
    React.useEffect(() => {
        api.get("messages/")
            .then((res) => setMessagesCount(res.data.length))
            .catch((err) => console.error(err));
    }, []);      

    return(
        <div className="flex flex-col gap-2">
            <p className="flex text-masabrown/50 mx-auto">En cours de construction ! </p>
            <p className="flex text-masabrown/50 mx-auto">A faire: nb messages non lus, oeuvre par catégorie </p>
            <div className="flex flex-row text-masabrown gap-2">
                <p>Nombre d'oeuvres postées:</p>
                <p>{artworksCount}</p>
            </div>
            <div className="flex flex-row text-masabrown gap-2">
                <p>Nombre de messages recus:</p>
                <p>{messagesCount}</p>
            </div>
        </div>
    )
}