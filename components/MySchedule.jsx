import React, { useState } from "react";
import "../App.css"

function MySchedule({ onClose }) {

    // Calendar states
    const [currentDate, setCurrentDate] = useState(new Date());
    const [selectedDate, setSelectedDate] = useState(new Date());

    // Get the current month and year
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();

    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    const monthName = currentDate.toLocaleString("default", {
        month: "long",
    });


    // Availability states
    const [availableDays, setAvailableDays] = useState([]);
    const [startTime, setStartTime] = useState("09:00");
    const [endTime, setEndTime] = useState("17:00");

    const [onlineEnabled, setOnlineEnabled] = useState(true);
    const [inPersonEnabled, setInPersonEnabled] = useState(false);

    const [availabilitySaved, setAvailabilitySaved] = useState(false);


    // Move to the previous month
    const previousMonth = () => {
        setCurrentDate(new Date(year, month - 1, 1));
    };


    // Move to the next month
    const nextMonth = () => {
        setCurrentDate(new Date(year, month + 1, 1));
    };


    return (

        <div className="schedule-overlay">

            <div className="schedule-modal">

                {/* Close button */}
                <div className="schedule-close">
                    <button onClick={onClose}>
                        ✕ Close
                    </button>
                </div>


                {/* Calendar section */}
                <h2 className="schedule-title">
                    My Calendar
                </h2>

                {/* Calendar month navigation */}
                <div className="calendar-header">

                    <button onClick={previousMonth}>
                        ←
                    </button>

                    <h3>{monthName} {year}</h3>

                    <button onClick={nextMonth}>
                        →
                    </button>

                </div>


                {/* Calendar days */}
                <div className="calendar-grid">

                    {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map(day => (
                        <strong key={day}>{day}</strong>
                    ))}

                    {/* Empty spaces before the first day */}
                    {Array.from({ length: firstDay }).map((_, index) => (
                        <div key={`empty-${index}`} />
                    ))}


                    {/* Display the days of the month */}
                    {Array.from({ length: daysInMonth }).map((_, index) => {

                        const day = index + 1;

                        const isSelected =
                            selectedDate.getDate() === day &&
                            selectedDate.getMonth() === month &&
                            selectedDate.getFullYear() === year;

                        return (
                            <button
                                key={day}
                                className={`calendar-day ${isSelected ? "selected" : ""}`}
                                onClick={() =>
                                    setSelectedDate(new Date(year, month, day))
                                }
                            >
                                {day}
                            </button>
                        );

                    })}

                </div>


                {/* Display the selected date */}
                <div className="selected-date">

                    <h3>Selected Date</h3>

                    <p>
                        {selectedDate.toLocaleDateString("en-US", {
                            year: "numeric",
                            month: "long",
                            day: "numeric"
                        })}
                    </p>

                </div>


                {/* Availability section */}
                <div className="availability-section">

                    <h2>My Availability</h2>

                    <p className="availability-description">
                        Manage when clients can request your companionship services.
                    </p>


                    {/* Choose available days */}
                    <div className="availability-card">

                        <h3>Available Days</h3>

                        {[
                            "Monday", "Tuesday", "Wednesday", "Thursday",
                            "Friday", "Saturday", "Sunday"
                        ].map(day => (

                            <label key={day} className="availability-option">

                                <input
                                    type="checkbox"
                                    checked={availableDays.includes(day)}
                                    onChange={() => {

                                        setAvailableDays(prev =>
                                            prev.includes(day)
                                                ? prev.filter(d => d !== day)
                                                : [...prev, day]
                                        );

                                        setAvailabilitySaved(false);

                                    }}
                                />

                                {" "}{day}

                            </label>

                        ))}

                    </div>


                    {/* Set available hours */}
                    <div className="availability-card">

                        <h3>Available Hours</h3>

                        <label>Start Time</label>

                        <input
                            type="time"
                            value={startTime}
                            onChange={e => {
                                setStartTime(e.target.value);
                                setAvailabilitySaved(false);
                            }}
                        />


                        <label>End Time</label>

                        <input
                            type="time"
                            value={endTime}
                            onChange={e => {
                                setEndTime(e.target.value);
                                setAvailabilitySaved(false);
                            }}
                        />

                    </div>


                    {/* Choose service types */}
                    <div className="availability-card">

                        <h3>Service Types</h3>

                        <label className="availability-option">

                            <input
                                type="checkbox"
                                checked={onlineEnabled}
                                onChange={e => {
                                    setOnlineEnabled(e.target.checked);
                                    setAvailabilitySaved(false);
                                }}
                            />

                            {" "}Online companionship

                        </label>


                        <label className="availability-option">

                            <input
                                type="checkbox"
                                checked={inPersonEnabled}
                                onChange={e => {
                                    setInPersonEnabled(e.target.checked);
                                    setAvailabilitySaved(false);
                                }}
                            />

                            {" "}In-person companionship

                        </label>

                    </div>


                    {/* Save availability settings */}
                    <button
                        className="save-availability"
                        onClick={() => setAvailabilitySaved(true)}
                    >
                        Save Availability
                    </button>


                    {/* Show confirmation after saving */}
                    {availabilitySaved && (

                        <p className="availability-success">
                            Availability settings saved for this session!
                        </p>

                    )}

                </div>

            </div>

        </div>

    );

}

export default MySchedule;
