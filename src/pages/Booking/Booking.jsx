import "./Booking.css";
import { useLocation, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import PaymentSuccessModal from "../../components/PaymentSuccessModal/PaymentSuccessModal";
import { generateBookingId } from "../../utils/bookingUtils";
import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
import { downloadInvoice } from "../../utils/invoiceGenerator";

import BookingHero from "../../components/BookingHero/BookingHero";
import HotelHighlights from "../../components/HotelHighlights/HotelHighlights";
import AvailabilityCheck from "../../components/AvailabilityCheck/AvailabilityCheck";
import RoomComparison from "../../components/RoomComparison/RoomComparison";

import GuestInformation from "../../components/GuestInformation/GuestInformation";
import AddOnServices from "../../components/AddOnServices/AddOnServices";
import SpecialRequests from "../../components/SpecialRequests/SpecialRequests";
import CouponOffers from "../../components/CouponOffers/CouponOffers";
import BookingSummary from "../../components/BookingSummary/BookingSummary";
import PaymentMethod from "../../components/PaymentMethod/PaymentMethod";
import TermsPolicy from "../../components/TermsPolicy/TermsPolicy";
import GuestReviews from "../../components/GuestReviews/GuestReviews";
import BookingNavigation from "../../components/BookingNavigation/BookingNavigation";
import WhyBookWithUs from "../../components/WhyBookWithUs/WhyBookWithUs";
import SelectedRoom from "../../components/SelectedRoom/SelectedRoom";

function Booking() {
    const { state } = useLocation();
    const editingBooking = state?.booking || null;

    const isEditing = state?.isEditing || false;
    const navigate = useNavigate();
    const room = state?.room || null;
    const [selectedRoom, setSelectedRoom] = useState(
        state?.room || null
    );
    useEffect(() => {

        if (state?.room) {
            setSelectedRoom(state.room);
        }

        if (editingBooking) {

            setBookingData({

                checkIn: editingBooking.checkIn || "",

                checkOut: editingBooking.checkOut || "",

                guests: editingBooking.guests || 1,

                fullName: editingBooking.fullName || "",

                email: editingBooking.email || "",

                phone: editingBooking.phone || "",

                country: editingBooking.country || "",

                address: editingBooking.address || "",

                city: editingBooking.city || "",

                zipCode: editingBooking.zipCode || "",

                earlyCheckIn: editingBooking.earlyCheckIn || false,

                lateCheckOut: editingBooking.lateCheckOut || false,

                airportTransfer: editingBooking.airportTransfer || false,

                specialRequest: editingBooking.specialRequest || "",

                addOns: editingBooking.addOns || [],

                paymentMethod:
                    editingBooking.paymentMethod || "UPI",

                paymentDetails:
                    editingBooking.paymentDetails || {

                        upiId: "",

                        cardHolder: "",

                        cardNumber: "",

                        expiry: "",

                        cvv: "",

                        bank: "",

                        userId: "",

                        password: "",

                        walletName: "",

                        walletPhone: "",

                    },

                couponCode:
                    editingBooking.couponCode || "",

                couponDiscount:
                    editingBooking.couponDiscount || 0,

                couponApplied:
                    editingBooking.couponApplied || false,

            });

        }

    }, [state, editingBooking]);
    const [bookingData, setBookingData] = useState({
        checkIn: "",
        checkOut: "",
        guests: 1,

        fullName: "",
        email: "",
        phone: "",

        country: "",
        address: "",
        city: "",
        zipCode: "",

        earlyCheckIn: false,
        lateCheckOut: false,
        airportTransfer: false,

        specialRequest: "",

        addOns: [],

        // Coupon
        couponCode: "",
        discount: 0,
        couponApplied: false,

        paymentMethod: "UPI",

        paymentDetails: {

            upiId: "",

            cardHolder: "",
            cardNumber: "",
            expiry: "",
            cvv: "",

            bank: "",
            userId: "",
            password: "",

            walletName: "",
            walletPhone: "",

        },

    });

    const [availabilityStatus, setAvailabilityStatus] = useState({
        loading: false,
        available: null,
        message: "",
    });
    const [paymentStatus, setPaymentStatus] = useState({
        verified: false,
        loading: false,
        paid: false,
        message: "",
    });

    const [agreements, setAgreements] = useState({
        terms: false,
        cancellation: false,
    });
    const [showSuccessModal, setShowSuccessModal] = useState(false);

    const [bookingId, setBookingId] = useState("");
    const validateBooking = () => {

        if (!selectedRoom) {
            return "Please select a room.";
        }

        if (!bookingData.checkIn) {
            return "Please select a check-in date.";
        }

        if (!bookingData.checkOut) {
            return "Please select a check-out date.";
        }

        if (!bookingData.fullName.trim()) {
            return "Please enter your full name.";
        }

        if (!bookingData.email.trim()) {
            return "Please enter your email.";
        }

        if (!bookingData.phone.trim()) {
            return "Please enter your phone number.";
        }

        if (!bookingData.country.trim()) {
            return "Please select your country.";
        }

        if (!bookingData.address.trim()) {
            return "Please enter your address.";
        }

        if (!bookingData.city.trim()) {
            return "Please enter your city.";
        }

        if (!bookingData.zipCode.trim()) {
            return "Please enter your ZIP code.";
        }

        if (!agreements.terms) {
            return "Please accept the Terms & Conditions.";
        }

        if (!agreements.cancellation) {
            return "Please accept the Cancellation Policy.";
        }

        return "";
    };
    useEffect(() => {
        console.log("Location state:", state);
        console.log("Selected Room:", selectedRoom);
        console.log("Booking Data:", bookingData);
    }, [state, selectedRoom, bookingData]);
    useEffect(() => {

        if (
            paymentStatus.paid ||
            bookingData.paymentMethod === "Pay at Hotel"
        ) {

            const id = generateBookingId();

            setBookingId(id);

            setShowSuccessModal(true);
        }

    }, [
        paymentStatus.paid,
        bookingData.paymentMethod
    ]);
    const invoiceBooking = {
        bookingId,
        room: selectedRoom,
        ...bookingData,
        paymentStatus:
            bookingData.paymentMethod === "Pay at Hotel"
                ? "Pending"
                : "Paid",
        totalAmount:
            (
                (selectedRoom?.price || selectedRoom?.pricePerNight || 0) -
                (bookingData.discount || 0)
            ),
        bookingDate: new Date().toISOString(),
    };
    return (
        <>
            <Navbar />

            <main className="booking-page">

                <BookingHero />
                <SelectedRoom room={selectedRoom} />

                <HotelHighlights />

                <AvailabilityCheck room={selectedRoom}
                    bookingData={bookingData}
                    setBookingData={setBookingData}
                    availabilityStatus={availabilityStatus}
                    setAvailabilityStatus={setAvailabilityStatus}
                />

                <RoomComparison room={selectedRoom} />

                {/* Guest Information + Add-On Services */}

                <div className="booking-info-addon-wrapper">

                    <GuestInformation
                        room={selectedRoom}
                        bookingData={bookingData}
                        setBookingData={setBookingData}
                    />


                    <AddOnServices
                        bookingData={bookingData}
                        setBookingData={setBookingData}
                    />

                </div>
                <div className="booking-request-coupon-grid">
                    <SpecialRequests
                        bookingData={bookingData}
                        setBookingData={setBookingData}
                    />
                    <CouponOffers
                        room={selectedRoom}
                        bookingData={bookingData}
                        setBookingData={setBookingData}
                    />
                </div>
                <div className="booking-summary-payment-grid">
                    <BookingSummary
                        room={selectedRoom}
                        bookingData={bookingData}
                    />

                    <PaymentMethod
                        room={selectedRoom}
                        bookingData={bookingData}
                        setBookingData={setBookingData}
                        paymentStatus={paymentStatus}
                        setPaymentStatus={setPaymentStatus}
                        agreements={agreements}
                        validateBooking={validateBooking}
                    />
                </div>

                <TermsPolicy
                    agreements={agreements}
                    setAgreements={setAgreements}
                />
                {/* Guest Reviews */}
                <GuestReviews />

                {/* Premium My Bookings CTA */}
                <BookingNavigation />

                {/* Why Book With Us */}
                <WhyBookWithUs />
                <pre>{JSON.stringify(bookingData, null, 2)}</pre>


            </main>
            <PaymentSuccessModal
                open={showSuccessModal}
                bookingId={bookingId}
                booking={invoiceBooking}
                onContinue={() => {


                    const existingBookings =
                        JSON.parse(localStorage.getItem("hotelBookings")) || [];

                    if (isEditing) {

                        const updatedBookings = existingBookings.map((item) => {

                            if (item.bookingId === editingBooking.bookingId) {

                                return {
                                    ...item,
                                    room: selectedRoom,
                                    ...bookingData,
                                    paymentStatus: "Paid",
                                    bookingStatus: "Confirmed",
                                };

                            }

                            return item;

                        });

                        localStorage.setItem(
                            "hotelBookings",
                            JSON.stringify(updatedBookings)
                        );

                    } else {
                        const roomPrice =
                            selectedRoom?.price ||
                            selectedRoom?.pricePerNight ||
                            0;

                        const checkInDate = new Date(bookingData.checkIn);
                        const checkOutDate = new Date(bookingData.checkOut);

                        const numberOfNights = Math.max(
                            1,
                            Math.ceil(
                                (checkOutDate - checkInDate) /
                                (1000 * 60 * 60 * 24)
                            )
                        );

                        const subtotal = roomPrice * numberOfNights;

                        const gst = subtotal * 0.18;

                        const totalAmount =
                            subtotal +
                            gst -
                            (bookingData.discount || 0);

                        const booking = {

                            bookingId,

                            room: selectedRoom,

                            ...bookingData,

                            // Customer Details
                            customerName: bookingData.fullName,
                            customerEmail: bookingData.email,
                            customerPhone: bookingData.phone,

                            // Room Details
                            roomNo: selectedRoom?.roomNo,
                            roomType: selectedRoom?.type,

                            roomPrice,

                            numberOfNights,

                            subtotal,

                            gst,

                            totalAmount,

                            bookingDate: new Date().toISOString(),

                            paymentStatus:
                                bookingData.paymentMethod === "Pay at Hotel"
                                    ? "Pending"
                                    : "Paid",

                            // Admin will update this later
                            bookingStatus: "Pending",

                        };

                        existingBookings.push(booking);
                        const hotelRooms =
                            JSON.parse(localStorage.getItem("hotelRooms")) || [];

                        const updatedRooms = hotelRooms.map(room => {

                            if (
                                room.roomNo === selectedRoom.roomNo ||
                                room.id === selectedRoom.id
                            ) {

                                return {

                                    ...room,

                                    status: "Occupied"

                                };

                            }

                            return room;

                        });

                        localStorage.setItem(
                            "hotelRooms",
                            JSON.stringify(updatedRooms)
                        );

                        localStorage.setItem(
                            "hotelBookings",
                            JSON.stringify(existingBookings)
                        );

                    }

                    setShowSuccessModal(false);
                    localStorage.removeItem("selectedRoom");

                    navigate("/my-bookings");

                }}
            />
            <Footer />
        </>
    );
}

export default Booking;