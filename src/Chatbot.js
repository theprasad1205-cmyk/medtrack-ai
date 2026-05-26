import { useState } from "react";

import "./Chatbot.css";

export default function Chatbot() {

    const [message, setMessage] =
        useState("");

    const [chat, setChat] =
        useState([]);

    const sendMessage = async () => {

        if (message === "") return;

        /* USER MESSAGE */

        const userMsg = {

            sender: "You",

            text: message

        };

        setChat((prev) => [
            ...prev,
            userMsg
        ]);

        try {

            const response = await fetch(

                "https://generativelanguage.googleapis.com/v1/models/gemini-1.5-flash:generateContent?key=AIzaSyAeLOI8OTv3dUW1dt4PcSyOe075DoAGmao",

                {

                    method: "POST",

                    headers: {

                        "Content-Type":
                            "application/json"

                    },

                    body: JSON.stringify({

                        contents: [

                            {

                                parts: [

                                    {

                                        text: message

                                    }

                                ]

                            }

                        ]

                    })

                }

            );

            const data =
                await response.json();

            console.log(data);

            let aiText =
                "🤖 AI did not reply";

            if (

                data.candidates &&
                data.candidates.length > 0 &&
                data.candidates[0].content &&
                data.candidates[0].content.parts &&
                data.candidates[0].content.parts.length > 0

            ) {

                aiText =

                    data.candidates[0]
                        .content.parts[0].text;

            }

            /* BOT MESSAGE */

            const botMsg = {

                sender: "AI Doctor",

                text: aiText

            };

            setChat((prev) => [
                ...prev,
                botMsg
            ]);

        }

        catch (error) {

            console.log(error);

            const botMsg = {

                sender: "AI Doctor",

                text:
                    "❌ AI Server Error"

            };

            setChat((prev) => [
                ...prev,
                botMsg
            ]);

        }

        setMessage("");

    };

    return (

        <div className="chatbot">

            {/* HEADER */}

            <div className="chat-header">

                ❤️ AI HeartCare Assistant

            </div>

            {/* CHAT BODY */}

            <div className="chat-body">

                {

                    chat.map((msg, index) => (

                        <div

                            key={index}

                            className={

                                msg.sender ===
                                    "You"

                                    ?

                                    "user-msg"

                                    :

                                    "bot-msg"

                            }

                        >

                            <b>

                                {msg.sender} :

                            </b>

                            {" "}

                            {msg.text}

                        </div>

                    ))

                }

            </div>

            {/* FOOTER */}

            <div className="chat-footer">

                <input

                    type="text"

                    placeholder="Ask AI..."

                    value={message}

                    onChange={(e) =>

                        setMessage(
                            e.target.value
                        )

                    }

                />

                <button

                    onClick={sendMessage}

                >

                    Send

                </button>

            </div>

        </div>

    );

}