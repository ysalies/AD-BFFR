import React, { useState } from "react";
import "../App.css";

function Bookings() {

    // Temporary booking requests for testing
    const [bookings, setBookings] = useState([
        {
            id: 1,
            clientName: "Alex",
            date: "December 5, 2026",
            time: "2:00 PM",
            duration: "2 hours",
            type: "Online",
            message: "I would like someone to talk to.",
            status: "Pending"
        },
        {
            id: 2,
            clientName: "Sam",
            date: "December 6, 2026",
            time: "4:00 PM",
            duration: "1 hour",
            type: "In-person",
            message: "I would like to arrange a companionship meetup.",
            status: "Pending"
        }
    ]);

    // Track the selected booking filter
    const [activeFilter, setActiveFilter] = useState("All");

    // Store the booking action waiting for confirmation
    const [selectedBooking, setSelectedBooking] = useState(null);

    // Track the booking being viewed
    const [viewingBookingId, setViewingBookingId] = useState(null);

    // Find the currently selected booking
    const viewingBooking = bookings.find(
        booking => booking.id === viewingBookingId
    );

    // Update the booking status
    const updateBooking = (id, newStatus) => {

        setBookings(previousBookings =>
            previousBookings.map(booking =>
                booking.id === id
                    ? { ...booking, status: newStatus }
                    : booking
            )
        );

    };

    // Count bookings by status
    const countBookings = (status) => {

        if (status === "All") {
            return bookings.length;
        }

        return bookings.filter(
            booking => booking.status === status
        ).length;

    };

    // Display bookings based on selected filter
    const filteredBookings = activeFilter === "All"
        ? bookings
        : bookings.filter(
            booking => booking.status === activeFilter
        );

    // Ask for confirmation before changing booking status
    const confirmBookingAction = (booking, newStatus) => {

        setSelectedBooking({
            id: booking.id,
            clientName: booking.clientName,
            newStatus: newStatus
        });

    };

    // Apply the confirmed booking action
    const handleConfirm = () => {

        if (!selectedBooking) return;

        updateBooking(selectedBooking.id, selectedBooking.newStatus);
        setSelectedBooking(null);

    };

    // Cancel the confirmation
    const handleCancel = () => {
        setSelectedBooking(null);
    };


    return (

        <section className="bookings-section">

            <h2>My Bookings</h2>

            <p className="bookings-description">
                Review and manage your incoming booking requests.
            </p>


            {/* Booking filters */}
            <div className="booking-filters">

                {["All", "Pending", "Accepted", "Declined", "Cancelled"].map(filter => (

                    <button
                        key={filter}
                        className={`booking-filter ${
                            activeFilter === filter ? "active" : ""
                        }`}
                        onClick={() => setActiveFilter(filter)}
                    >
                        {filter} ({countBookings(filter)})
                    </button>

                ))}

            </div>


            {/* Booking request list */}
            <div className="booking-list">

                {filteredBookings.length === 0 ? (

                    <p className="bookings-empty">
                        No {activeFilter.toLowerCase()} bookings found.
                    </p>

                ) : (

                    filteredBookings.map(booking => (

                        <div className="booking-card" key={booking.id}>

                            <div className="booking-card-header">

                                <h3>{booking.clientName}</h3>

                                <span className={`booking-status ${booking.status.toLowerCase()}`}>
                                    {booking.status}
                                </span>

                            </div>

                            <div className="booking-summary">

                                <p><strong>Date:</strong> {booking.date}</p>
                                <p><strong>Time:</strong> {booking.time}</p>

                            </div>

                            <button
                                className="booking-view-button"
                                onClick={() => setViewingBookingId(booking.id)}
                            >
                                View Details
                            </button>

                        </div>

                    ))

                )}

            </div>


            {/* Booking details popup */}
            {viewingBooking && (

                <div className="booking-confirm-overlay">

                    <div className="booking-details-modal">

                        <h3>Booking Details</h3>

                        <div className="booking-details">

                            <p><strong>Client:</strong> {viewingBooking.clientName}</p>
                            <p><strong>Date:</strong> {viewingBooking.date}</p>
                            <p><strong>Time:</strong> {viewingBooking.time}</p>
                            <p><strong>Duration:</strong> {viewingBooking.duration}</p>
                            <p><strong>Type:</strong> {viewingBooking.type}</p>
                            <p><strong>Message:</strong> {viewingBooking.message}</p>

                            <p>
                                <strong>Status:</strong>{" "}
                                <span className={`booking-status ${viewingBooking.status.toLowerCase()}`}>
                                    {viewingBooking.status}
                                </span>
                            </p>

                        </div>

                        {viewingBooking.status === "Pending" && (

                            <div className="booking-actions">

                                <button
                                    className="booking-accept"
                                    onClick={() => confirmBookingAction(viewingBooking, "Accepted")}
                                >
                                    Accept
                                </button>

                                <button
                                    className="booking-decline"
                                    onClick={() => confirmBookingAction(viewingBooking, "Declined")}
                                >
                                    Decline
                                </button>

                            </div>

                        )}

                        <button
                            className="booking-close-button"
                            onClick={() => setViewingBookingId(null)}
                        >
                            Close
                        </button>

                    </div>

                </div>

            )}
                {/* Temporary client cancellation simulation */}
                {viewingBooking && viewingBooking.status === "Accepted" && (

                <button
                    className="booking-decline"
                    onClick={() => updateBooking(viewingBooking.id, "Cancelled")}
                >
                    Simulate Client Cancellation
                </button>

            )}

            {/* Booking confirmation popup */}
            {selectedBooking && (

                <div className="booking-confirm-overlay">

                    <div className="booking-confirm-box">

                        <h3>Confirm Booking Action</h3>

                        <p>
                            Are you sure you want to {selectedBooking.newStatus.toLowerCase()}
                            {" "}the booking request from{" "}
                            <strong>{selectedBooking.clientName}</strong>?
                        </p>

                        <div className="booking-confirm-actions">

                            <button
                                className="booking-confirm-yes"
                                onClick={handleConfirm}
                            >
                                Yes, {selectedBooking.newStatus}
                            </button>

                            <button
                                className="booking-confirm-no"
                                onClick={handleCancel}
                            >
                                Cancel
                            </button>

                        </div>

                    </div>

                </div>

            )}

        </section>

    );

}

export default Bookings;
