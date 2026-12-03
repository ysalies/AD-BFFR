import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import Message from "../components/Message";
import Bookings from "../components/Bookings";
import MySchedule from "../components/MySchedule";

import {
    LayoutDashboard,
    UserRound,
    MessageCircle,
    CalendarCheck,
    CalendarDays,
    LogOut
} from "lucide-react";

import "../App.css";

function Dashboard() {

    // Store dashboard information
    const [greeting, setGreeting] = useState("");
    const [username, setUsername] = useState("Provider");

    // Track the selected section
    const [activeSection, setActiveSection] = useState("dashboard");
    const [showSchedule, setShowSchedule] = useState(false);

    const navigate = useNavigate();


    // Load provider information
    useEffect(() => {

        // Get the current time for the greeting
        const hour = new Date().getHours();

        setGreeting(
            hour < 12
                ? "Good Morning"
                : hour < 18
                ? "Good Afternoon"
                : "Good Evening"
        );

        // Get the saved username
        const storedUser = JSON.parse(
            localStorage.getItem("user") || "null"
        );

        if (storedUser) {
            setUsername(storedUser.username || "Provider");
        }

    }, []);


    // Handle logout
    const handleLogout = () => {

        // Remove saved login information
        localStorage.removeItem("user");
        localStorage.removeItem("token");

        // Return to the login page
        navigate("/");

    };


    // Dashboard quick-access card information
    const cards = [
        {
            title: "My Profile",
            description: "View and manage your provider information.",
            action: () => navigate("/profile-provider")
        },
        {
            title: "Messages",
            description: "View and respond to client messages.",
            action: () => setActiveSection("messages")
        },
        {
            title: "Bookings",
            description: "View incoming companionship requests.",
            action: () => setActiveSection("bookings")
        },
        {
            title: "My Schedule",
            description: "View your calendar and manage your available days and hours.",
            action: () => setShowSchedule(true)
        }
    ];


    return (

        <div className="dashboard-container">

            <main className="dashboard-main">

                {/* Dashboard header */}
                <header className="dashboard-header">

                    <div>
                        <h1>
                            {greeting}, {username}!
                        </h1>

                        <p>
                            Welcome to your provider dashboard.
                        </p>
                    </div>

                    <div className="provider-account">
                        Provider Account
                    </div>

                </header>


                {/* Welcome message */}
                <section className="welcome-card">

                    <h2>
                        Welcome to Boyfriend 4 Rent!
                    </h2>

                    <p>
                        Manage your profile, communicate with clients,
                        and keep track of your companionship services
                        all in one place.
                    </p>

                </section>


                {/* Dashboard quick access */}
                {activeSection === "dashboard" && (

                    <section className="dashboard-cards">

                        {cards.map((item, index) => (
                            <button
                                key={index}
                                className="dashboard-card"
                                onClick={item.action}
                            >
                                <h3>{item.title}</h3>

                                <p>{item.description}</p>
                            </button>
                        ))}

                    </section>

                )}


                {/* Messages section */}
                {activeSection === "messages" && (

                    <section className="dashboard-section">
                        <Message />
                    </section>

                )}


                {/* Bookings section */}
                {activeSection === "bookings" && (

                    <Bookings />

                )}


                {/* Schedule popup */}
                {showSchedule && (

                    <MySchedule
                        onClose={() => setShowSchedule(false)}
                    />

                )}

            </main>


            {/* Bottom navigation */}
            <nav className="dashboard-bottom-nav">

                {/* Dashboard button */}
                <button
                    className="nav-button"
                    title="Dashboard"
                    onClick={() => {
                        setActiveSection("dashboard");
                        setShowSchedule(false);
                        navigate("/dashboard");
                    }}
                >
                    <LayoutDashboard size={24} />
                </button>


                {/* Profile button */}
                <button
                    className="nav-button"
                    title="My Profile"
                    onClick={() => navigate("/profile-provider")}
                >
                    <UserRound size={24} />
                </button>


                {/* Messages button */}
                <button
                    className="nav-button"
                    title="My Messages"
                    onClick={() => {
                        setActiveSection("messages");
                        setShowSchedule(false);
                    }}
                >
                    <MessageCircle size={24} />
                </button>


                {/* Bookings button */}
                <button
                    className="nav-button"
                    title="Bookings"
                    onClick={() => {
                        setActiveSection("bookings");
                        setShowSchedule(false);
                    }}
                >
                    <CalendarCheck size={24} />
                </button>


                {/* Schedule button */}
                <button
                    className="nav-button"
                    title="My Schedule"
                    onClick={() => {
                        setShowSchedule(true);
                    }}
                >
                    <CalendarDays size={24} />
                </button>


                {/* Logout button */}
                <button
                    className="nav-button"
                    title="Logout"
                    onClick={handleLogout}
                >
                    <LogOut size={24} />
                </button>

            </nav>

        </div>

    );

}

export default Dashboard;
