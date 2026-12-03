import React, { useState, useEffect } from "react";

function ProfileProvider() {

    const [displayName, setDisplayName] = useState("");
    const [about, setAbout] = useState("");
    const [interests, setInterests] = useState("");
    const [age, setAge] = useState("");
    const [location, setLocation] = useState("");
    const [profileImage, setProfileImage] = useState("");
    const [availability, setAvailability] = useState("Available");

    const [isEditing, setIsEditing] = useState(false);

    useEffect(() => {
    const savedProfile = localStorage.getItem("profileProvider");

    if (savedProfile) {
        const profile = JSON.parse(savedProfile);

        setDisplayName(profile.displayName);
        setAge(profile.age);
        setLocation(profile.location);
        setAbout(profile.about);
        setInterests(profile.interests);
        setProfileImage(profile.profileImage || "");
        setAvailability(profile.availability || "Available");  
    }
}, []);

    const handleImageChange = (e) => {
    const file = e.target.files[0];

    if (file) {
        const reader = new FileReader();

        reader.onloadend = () => {
            setProfileImage(reader.result);
        };

        reader.readAsDataURL(file);
    }
};
    const handleSave = (e) => {
    e.preventDefault();

    localStorage.setItem("profileProvider", JSON.stringify({
        displayName,
        about,
        interests,
        profileImage,
        availability,
        age,
        location
    }));

    setIsEditing(false);
    };

    const handleAvailability = () => {
    const newStatus = availability === "Available"
        ? "Unavailable"
        : "Available";

    setAvailability(newStatus);

    const savedProfile = JSON.parse(
        localStorage.getItem("profileProvider") || "{}"
        );

        localStorage.setItem("profileProvider", JSON.stringify({
            ...savedProfile,
            availability: newStatus
        }));
        };

    return (
        <div className="profile-provider">

            <h2 className="profile-title">My Profile</h2>

            {isEditing ? (

                <form onSubmit={handleSave}>

                    <label>Profile Picture</label>

                    <input
                        type="file"
                        accept="image/*"
                        onChange={handleImageChange}
                    />

                    <label>Display Name</label>
                    <input
                        type="text"
                        value={displayName}
                        onChange={(e) => setDisplayName(e.target.value)}
                        required
                    />
                    <label>Age</label>
                    <input
                        type="number"
                        value={age}
                        onChange={(e) => setAge(e.target.value)}
                        min="18"
                        required
                    />

                    <label>Location</label>
                    <input
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="e.g. Kalibo, Aklan"
                    />

                    <label>About Me</label>
                    <textarea
                        value={about}
                        onChange={(e) => setAbout(e.target.value)}
                    />

                    <label>Interests</label>
                    <input
                        type="text"
                        value={interests}
                        onChange={(e) => setInterests(e.target.value)}
                    />

                    <button type="submit">Save Profile</button>

                </form>

            ) : (

                <div className="profile-info">

                    <div className="profile-avatar">

                    {profileImage ? (
                    <img src={profileImage} alt="Profile" />
            ) : (
                    displayName.charAt(0).toUpperCase() || "?"
                    )}

                    </div>

                    <div className="profile-details">

                        <h2>{displayName || "Your Name"}</h2>

                        <p>{about || "Tell others a little about yourself!"}</p>
                        
                        <p>Age: {age || "Not specified"}</p>
                        
                        <p>Location: {location || "Not specified"}</p>

                        <h3>My Interests</h3>
                        <p>{interests || "Add your interests here."}</p>
                        
                        <div className="profile-availability">
                        
                        <h3>Booking Availability</h3>
                        <p>{availability}</p>
                        
                        <button onClick={handleAvailability}>
                        Change Availability
                        </button>
                    </div>

                        <button onClick={() => setIsEditing(true)}>
                            Edit Profile
                        </button>

                    </div>

                </div>

            )}

        </div>
    );
}

export default ProfileProvider;
