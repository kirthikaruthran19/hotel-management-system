import styles from "./Rooms.module.css";
import { useEffect, useState } from "react";

import { roomsData } from "../../../data/roomsData";
import Sidebar from "../../../admin-components/Sidebar/Sidebar";
import Topbar from "../../../admin-components/Topbar/Topbar";
import {
    FiSearch,
    FiFilter,
    FiRefreshCw,
    FiEdit,
    FiTrash2,
    FiPlus,
} from "react-icons/fi";



export default function Rooms() {
    const [newRoom, setNewRoom] = useState({
        roomNumber: "",
        name: "",
        type: "",
        status: "Available",
    });
    const [showModal, setShowModal] = useState(false);
    const [rooms, setRooms] = useState([]);
    const [isEditing, setIsEditing] = useState(false);
    const [editingId, setEditingId] = useState(null);
    useEffect(() => {

        const storedRooms =
            JSON.parse(localStorage.getItem("hotelRooms")) || [];

        setRooms(storedRooms);

    }, []);

    const saveRoom = () => {
        const storedRooms =
            JSON.parse(localStorage.getItem("hotelRooms")) || [];

        const selectedRoom = roomsData.find(
            (room) => room.category === newRoom.type
        );

        if (!selectedRoom) {
            alert("Please select a room type.");
            return;
        }

        const roomToSave = {
            id: isEditing ? editingId : Date.now(),
            roomNumber: newRoom.roomNumber,
            name: newRoom.name,
            category: newRoom.type,
            status: newRoom.status,
            price: selectedRoom.price,
            image: selectedRoom.image,
            guests: selectedRoom.guests,
            beds: selectedRoom.beds,
            size: selectedRoom.size,
            rating: selectedRoom.rating,
            amenities: selectedRoom.amenities,
            description: selectedRoom.description,
        };

        let updatedRooms;

        if (isEditing) {
            updatedRooms = storedRooms.map((room) =>
                room.id === editingId ? roomToSave : room
            );
        } else {
            updatedRooms = [...storedRooms, roomToSave];
        }

        localStorage.setItem(
            "hotelRooms",
            JSON.stringify(updatedRooms)
        );

        setRooms(updatedRooms);

        setNewRoom({
            roomNumber: "",
            name: "",
            type: "",
            status: "Available",
        });

        setIsEditing(false);
        setEditingId(null);

        // Close modal automatically
        setShowModal(false);
    };
    const editRoom = (room) => {

        setIsEditing(true);

        setEditingId(room.id);

        setNewRoom({
            roomNumber: room.roomNumber || "",
            name: room.name || "",
            type: room.category || room.type || "",
            status: room.status || "Available",
        });

        setShowModal(true);

    };
    const deleteRoom = (id) => {

        const storedRooms =
            JSON.parse(localStorage.getItem("hotelRooms")) || [];

        const updated =
            storedRooms.filter(room => room.id !== id);

        localStorage.setItem(
            "hotelRooms",
            JSON.stringify(updated)
        );

        setRooms(updated);

    };
    return (
        <div className={styles.layout}>

            {/* Sidebar */}
            <Sidebar />

            {/* Right Side */}
            <div className={styles.mainContent}>

                {/* Topbar */}
                <Topbar
                    title="Rooms Management"
                    subtitle="Manage hotel rooms and availability"
                />
                <div className={styles.roomsPage}>
                    {/* Header */}
                    <div className={styles.header}>
                        <div>
                            <h1>Rooms Management</h1>
                            <p>Dashboard / Rooms</p>
                        </div>

                        <button
                            className={styles.addBtn}
                            onClick={() => {
                                console.log("Button Clicked");
                                setShowModal(true);
                            }}
                        >
                            <FiPlus />
                            Add Room
                        </button>
                    </div>

                    {/* Filters */}
                    <div className={styles.filters}>
                        <div className={styles.searchBox}>
                            <FiSearch />
                            <input
                                type="text"
                                placeholder="Search room number or type..."
                            />
                        </div>

                        <select className={styles.select}>
                            <option>All Status</option>
                            <option>Available</option>
                            <option>Occupied</option>
                            <option>Maintenance</option>
                        </select>

                        <button className={styles.filterBtn}>
                            <FiFilter />
                            Filter
                        </button>

                        <button className={styles.resetBtn}>
                            <FiRefreshCw />
                            Reset
                        </button>
                    </div>

                    {/* Stats */}
                    <div className={styles.statsGrid}>
                        <div className={styles.card}>
                            <h4>Total Rooms</h4>
                            <h2>{rooms.length}</h2>
                        </div>

                        <div className={styles.card}>
                            <h4>Available</h4>
                            <h2>{rooms.filter(room => room.status === "Available").length}</h2>
                        </div>

                        <div className={styles.card}>
                            <h4>Occupied</h4>
                            <h2>{rooms.filter(room => room.status === "Occupied").length}</h2>
                        </div>

                        <div className={styles.card}>
                            <h4>Maintenance</h4>
                            <h2>{rooms.filter(room => room.status === "Maintenance").length}</h2>
                        </div>
                    </div>

                    {/* Table */}
                    <div className={styles.tableContainer}>
                        <table className={styles.table}>
                            <thead>
                                <tr>
                                    <th>Room No</th>
                                    <th>Type</th>
                                    <th>Price</th>
                                    <th>Guests</th>
                                    <th>Status</th>
                                    <th>Action</th>
                                </tr>
                            </thead>

                            <tbody>
                                {rooms.map((room) => (
                                    <tr key={room.id}>
                                        <td>{room.roomNumber || room.id}</td>
                                        <td>{room.category || room.type}</td>
                                        <td>{room.price}</td>
                                        <td>{room.guests}</td>

                                        <td>
                                            <span
                                                className={`${styles.badge} ${room.status === "Available"
                                                    ? styles.available
                                                    : room.status === "Occupied"
                                                        ? styles.occupied
                                                        : styles.maintenance
                                                    }`}
                                            >
                                                {room.status}
                                            </span>
                                        </td>

                                        <td>
                                            <div className={styles.actions}>
                                                <button onClick={() => editRoom(room)}>
                                                    <FiEdit />
                                                </button>

                                                <button
                                                    onClick={() => deleteRoom(room.id)}
                                                >
                                                    <FiTrash2 />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    {/* Pagination */}
                    <div className={styles.pagination}>
                        <button>Previous</button>
                        <button className={styles.active}>1</button>
                        <button>2</button>
                        <button>3</button>
                        <button>Next</button>
                    </div>

                    {showModal && (
                        <div className={styles.modalOverlay}>
                            <div className={styles.modal}>

                                <h2>{isEditing ? "Edit Room" : "Add New Room"}</h2>

                                <input
                                    type="text"
                                    placeholder="Room Number"
                                    value={newRoom.roomNumber}
                                    onChange={(e) =>
                                        setNewRoom({ ...newRoom, roomNumber: e.target.value })
                                    }
                                />

                                <input
                                    type="text"
                                    placeholder="Room Name"
                                    value={newRoom.name}
                                    onChange={(e) =>
                                        setNewRoom({ ...newRoom, name: e.target.value })
                                    }
                                />

                                <select
                                    value={newRoom.type}
                                    onChange={(e) =>
                                        setNewRoom({ ...newRoom, type: e.target.value })
                                    }
                                >
                                    <option value="">Select Room Type</option>
                                    <option value="Single">Single</option>
                                    <option value="Double">Double</option>
                                    <option value="Deluxe">Deluxe</option>
                                    <option value="Suite">Suite</option>
                                    <option value="Premium Deluxe">Premium Deluxe</option>
                                    <option value="Executive Suite">Executive Suite</option>
                                </select>



                                <select
                                    value={newRoom.status}
                                    onChange={(e) =>
                                        setNewRoom({ ...newRoom, status: e.target.value })
                                    }
                                >
                                    <option value="Available">Available</option>
                                    <option value="Occupied">Occupied</option>
                                    <option value="Maintenance">Maintenance</option>
                                </select>

                                <div className={styles.modalButtons}>
                                    <button onClick={saveRoom}>
                                        {isEditing ? "Update Room" : "Save Room"}
                                    </button>

                                    <button onClick={() => setShowModal(false)}>
                                        Cancel
                                    </button>
                                </div>

                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}