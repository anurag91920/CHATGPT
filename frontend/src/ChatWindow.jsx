import "./ChatWindow.css";
import Chat from "./Chat.jsx";
import { MyContext } from "./MyContext.jsx";
import { useContext, useState, useEffect } from "react";
import { ScaleLoader } from "react-spinners";


function ChatWindow() {
    const {
        prompt,
        setPrompt,
        reply,
        setReply,
        currThreadId,
        setPrevChats,
        setNewChat
    } = useContext(MyContext);

    const [loading, setLoading] = useState(false);
    const [isOpen, setIsOpen] = useState(false);
    const [isOpened, setIsOpened] = useState(false);

    const getReply = async () => {
        setLoading(true);
        setNewChat(false);

        const options = {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                message: prompt,
                threadId: currThreadId
            })
        };

        try {
            const response = await fetch("http://localhost:9090/api/chat", options);
            const res = await response.json();
            setReply(res.reply);
        } catch (err) {
            console.log(err);
        }
        setLoading(false);
    };

    useEffect(() => {
        if (prompt && reply) {
            setPrevChats(prevChats => [
                ...prevChats,
                { role: "user", content: prompt },
                { role: "assistant", content: reply }
            ]);
        }

        setPrompt("");
    }, [reply]);

    const handleProfileClick = () => {
        setIsOpen(!isOpen);
    };

    const handleClick = () => {
        setIsOpened(!isOpened);
    };

    return (
        <div className="chatWindow">
            <div className="navbar">
                <span>SigmaGPT <i className="fa-solid fa-chevron-down"></i></span>
                <div className="userIconDiv" onClick={handleProfileClick}>
                    <span className="userIcon"><i className="fa-solid fa-user"></i></span>
                </div>
            </div>

            {isOpen && (
                <div className="dropDown">
                    <div className="dropDownItem" >
                        <i className="fa-solid fa-user"></i> Login
                    </div>
                    <div className="dropDownItem" >
                        <i className="fa-solid fa-user-plus"></i> Signup
                    </div>
                    <div className="dropDownItem">
                        <i className="fa-solid fa-gear"></i> Settings
                    </div>
                    <div className="dropDownItem">
                        <i className="fa-solid fa-cloud-arrow-up"></i> Upgrade plan
                    </div>
                    <div className="dropDownItem" >
                        <i className="fa-solid fa-arrow-right-from-bracket"></i> Logout
                    </div>
                </div>
            )}

            <Chat />

            <ScaleLoader color="#fff" loading={loading} />

            <div className="chatInput">
                <div className="inputBox">
                    <div className="userIconDiv-Plus" onClick={handleClick}>
                        <span className="userIcon-Plus"><i className="fa-solid fa-plus"></i></span>
                    </div>

                    {isOpened && (
                        <div className="dropDown-Plus">
                            <div className="dropDownItem-Plus">
                                <i className="fa-solid fa-file-circle-plus"></i> Add Photos and Files
                            </div>
                            <div className="dropDownItem-Plus">
                                <i className="fa-solid fa-image"></i> Create Image
                            </div>
                            <div className="dropDownItem-Plus">
                                <i className="fa-solid fa-web-awesome"></i> Web Search
                            </div>
                            <div className="dropDownItem-Plus">
                                <i className="fa-solid fa-arrow-right-from-bracket"></i> Add from URL
                            </div>
                        </div>
                    )}

                    <input
                        placeholder="Ask anything"
                        value={prompt}
                        onChange={(e) => setPrompt(e.target.value)}
                        onKeyDown={(e) => (e.key === "Enter" ? getReply() : "")}
                        disabled={loading}
                    />
                    <i className="fa-solid fa-microphone rightIcon"></i>
                    <div id="submit" onClick={getReply}>
                        <i className="fa-solid fa-paper-plane"></i>
                    </div>
                </div>
                <p className="info">
                    SigmaGPT can make mistakes. Check important info. See Cookie Preferences.
                </p>
            </div>

        </div>
    );
}

export default ChatWindow;  