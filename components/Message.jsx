import React, { useEffect, useRef, useState } from "react";

function Message() {
    const STORAGE_KEY = "providerMessages";

    // Sample conversations for frontend testing
    const [contacts, setContacts] = useState(() => {
    const savedContacts = localStorage.getItem("providerMessages");

    if (savedContacts) {
        return JSON.parse(savedContacts);
    }

    return [
        {
            id: 1,
            name: "Alex",
            status: "Online",
            unread: true,
            messages: [
                {
                    id: 1,
                    sender: "them",
                    text: "Hey! How are you?",
                    time: "10:30 AM"
                },
                {
                    id: 2,
                    sender: "me",
                    text: "I'm doing good!",
                    time: "10:32 AM"
                }
            ]
        },
        {
            id: 2,
            name: "Sam",
            status: "Offline",
            unread: false,
            messages: [
                {
                    id: 3,
                    sender: "them",
                    text: "Hello there!",
                    time: "11:00 AM"
                }
            ]
        }
    ];
});

    const [activeChat, setActiveChat] = useState(1);
    const [message, setMessage] = useState("");
    const [search, setSearch] = useState("");

    const messagesEndRef = useRef(null);
        useEffect(() => {
            localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(contacts)
        );
    }, [contacts]);

    // Find the currently selected conversation
    const selectedContact = contacts.find(
        (contact) => contact.id === activeChat
    );

    // Filter contacts using the search input
    const filteredContacts = contacts.filter((contact) =>
        contact.name.toLowerCase().includes(search.toLowerCase())
    );

    // Scroll to the latest message
    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [selectedContact?.messages]);

    // Allows Enter to Send a message 
    const handleSend = () => {
        if (!message.trim()) return;

        const chatId = activeChat;

        const newMessage = {
            id: Date.now(),
            sender: "me",
            text: message.trim(),
            time: new Date().toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit"
        })
    };

        setContacts((previousContacts) =>
            previousContacts.map((contact) =>
            contact.id === chatId
                ? {
                    ...contact,
                    messages: [...contact.messages, newMessage]
                }
                : contact
        )
    );

        setMessage("");

    // Generate a reply based on the message
    const userMessage = message.trim().toLowerCase();

    let reply;

    if (
        userMessage.includes("hi") ||
        userMessage.includes("hey") ||
        userMessage.includes("hello")
    ) {
        reply = "Hey! How are you?";
    }
    else if (userMessage.includes("how are you")) {
        reply = "I'm doing good! How about you?";
    }
    else if (
        userMessage.includes("good morning")
    ) {
        reply = "Good morning! Hope you have a nice day!";
    }
    else if (userMessage.includes("good night")) {
        reply = "Good night! Talk to you soon!";
    }
    else if (
        userMessage.includes("bye") ||
        userMessage.includes("goodbye")
    ) {
        reply = "Talk to you later!";
    }
    else if (userMessage.includes("thank")) {
        reply = "You're welcome! 😊";
    }
    else {
        reply = "Ohh, really? Tell me more!";
    }

        const replyMessage = {
        id: Date.now() + 1,
        sender: "them",
        text: reply,
        time: new Date().toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit"
        })
    };

    // Simulate a reply after 1.5 seconds
        setTimeout(() => {
        setContacts((previousContacts) =>
            previousContacts.map((contact) =>
                contact.id === chatId
                    ? {
                        ...contact,
                        messages: [...contact.messages, replyMessage]
                    }
                    : contact
                )
            );
        }, 1500);
    };

    // Allow Enter to send a message
    const handleKeyPress = (e) => {
        if (e.key === "Enter") {
            handleSend();
        }
    };

    return (
        <div className="messenger-container">

            {/* Conversation Sidebar */}
            <div className="chat-sidebar">

                <div className="sidebar-heading">
                    <h2>Messages</h2>
                </div>

                {/* Search Conversations */}
                <div className="chat-search">
                    <input
                        type="text"
                        placeholder="Search conversations..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>

                {/* Contact List */}
                <div className="contact-list">
                    {filteredContacts.map((contact) => {

                        const lastMessage =
                            contact.messages[contact.messages.length - 1];

                        return (
                            <div
                                className={`contact ${
                                    activeChat === contact.id ? "active" : ""
                                }`}
                                key={contact.id}
                                onClick={() => setActiveChat(contact.id)}
                            >
                                <div className="avatar">
                                    {contact.name[0].toUpperCase()}
                                </div>

                                <div className="contact-info">
                                    <div className="contact-heading">
                                    <h4>{contact.name}</h4>

                                <div className="contact-meta">
                                    {contact.unread && (
                                <span className="unread-dot"></span>
                            )}

                                <small>{lastMessage?.time || ""}</small>
                            </div>
                        </div>

                                    <small>
                                        {lastMessage?.sender === "me"
                                            ? "You: "
                                            : ""}
                                        {lastMessage?.text || "No messages yet"}
                                    </small>
                                </div>

                                <span
                                    className={`status-dot ${
                                        contact.status === "Online"
                                            ? "online"
                                            : ""
                                    }`}
                                ></span>
                            </div>
                        );
                    })}

                    {filteredContacts.length === 0 && (
                        <p className="no-contacts">
                            No conversations found.
                        </p>
                    )}
                </div>
            </div>

            {/* Main Chat Area */}
            <div className="chat-main">

                {selectedContact ? (
                    <>
                        {/* Chat Header */}
                        <div className="chat-header">
                            <div className="avatar">
                                {selectedContact.name[0].toUpperCase()}
                            </div>

                            <div className="header-info">
                                <h3>{selectedContact.name}</h3>
                                <small>{selectedContact.status}</small>
                            </div>
                        </div>

                        {/* Messages */}
                        <div className="chat-messages">

                            <div className="message-date">
                                Conversation
                            </div>

                            {selectedContact.messages.map((msg) => (
                            <div
                            key={msg.id}
                            className={`message-row ${msg.sender}`}
                        >
                            <div className="message-content">
                            <div className={`message-bubble ${msg.sender}`}>
                            {msg.text}
                            </div>

                            <small className="message-time">
                            {msg.time}
                        </small>
                    </div>
                </div>
                            ))}

                            <div ref={messagesEndRef}></div>
                        </div>

                        {/* Message Input */}
                        <div className="chat-input">
                            <input
                                type="text"
                                placeholder="Type a message..."
                                value={message}
                                onChange={(e) => setMessage(e.target.value)}
                                onKeyDown={handleKeyPress}
                            />

                            <button
                                type="button"
                                onClick={handleSend}
                                disabled={!message.trim()}
                            >
                                Send
                            </button>
                        </div>
                    </>
                ) : (
                    <div className="empty-chat">
                        <h3>Select a conversation</h3>
                        <p>Choose someone from your messages to start chatting.</p>
                    </div>
                )}

            </div>
        </div>
    );
}

export default Message;
