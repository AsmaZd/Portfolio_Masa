import React from "react";
import type { Message } from "../../types/message";
import api from "../../api";
import MessageEditModal from "../edits/MessageEditModel";


export default function MessageTab(){
    type MessageFilter = "all" | "read" | "unread"

    const [messagesList, setMessagesList] = React.useState<Message[]>([]);
    const [error, setError] = React.useState<string | null>(null);
    const [loading, setLoading] = React.useState<boolean>(true);
    const [isReadModalOpen, setIsReadModalOpen] = React.useState<boolean>(false);
    const [selectedMessage, setSelectedMessage] = React.useState<Message>();
    const [messages, setMessages] =React.useState<Message[]>([])
    const [showNotReadOnly, setShowNotReadOnly] = React.useState<boolean>(false);
    const [filter, setFilter] = React.useState<MessageFilter>("all")


    const diplayedMessages = messagesList.filter((message) => {
        if (filter === "read") return message.isRead
        if (filter === "unread") return !message.isRead
        return message;
    }
    )

    // const NotReadMessages = messages.filter(
    //     (message) => !message.isRead
    // )

    React.useEffect(() => {
        api.get('messages/')
            .then((res) => setMessagesList(res.data))
            .catch((err) => setError(err))
            .finally(() => setLoading(false))
    }, [])

    return(
        <div className="bg-masabrown/30 rounded-lg md:m-4">
            <div className="flex flex-row overflow-x-auto no-scrollbar items-center border-y-1 border-masabeige text-xs text-masabrown/80 p-1 gap-2 
                        md:text-sm"
                >
                    <button onClick={() => setFilter("all")}
                            className="hover:font-bold">
                            tous
                    </button>
                    <button onClick={() => setFilter("read")}
                            className="hover:font-bold"
                    >
                            lu
                    </button>
                    <button onClick={() => setFilter("unread")}
                            className="hover:font-bold">
                            pas lu
                    </button>
            </div>

            {/* Messages */}
            {/* <div className="bg-blue-100 m-2"> */}
                { loading ? (
                    <p> loading </p>
                ) : error ? (
                    <p>error</p>
                ) : messagesList ? (
                    // <p>message</p>$
                    <div className="m-2 p-2">
                        {/* {showReadOnly ? (
                            setMessages(ReadMessages)
                        ) : showNotReadOnly ? (
                            setMessages(NotReadMessages)
                        ) : null ( */}

                        {diplayedMessages.map((message) => (
                                <div key={message._id}
                                    className="flex flex-col m-2 px-2 text-masabrown/80 bg-taupe-50"
                                >
                                    <div className="grid grid-cols-5 border-b-2 text-sm">
                                        <p className="flex justify-start">{message.name}:</p>
                                        <p className="flex justify-start col-span-3 truncate">{message.email}</p>
                                        <button onClick={() => {setIsReadModalOpen(true); setSelectedMessage(message)}}
                                            className="flex justify-end">{message.isRead.toString()}</button>
                                    </div>
                                    <div className="p-2 text-masabrown">
                                        {message.content}
                                    </div>
                                    
                                </div>

                                
                        ))}
                        {/* )} */}
                        <MessageEditModal isOpen={isReadModalOpen} 
                                        currentMessage={selectedMessage}
                                        onClose={() => {setIsReadModalOpen(false); setSelectedMessage(null)}} 
                                        onSave={(createdMessage: Message) => {setMessages((prev) => [createdMessage, ...prev]);
                                        }}>                                    
                        </MessageEditModal>
                    </div>

                    
                    
                    
                ) : null
                }

            </div>
        // </div>
    )
}