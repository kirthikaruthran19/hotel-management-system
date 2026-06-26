import { useState } from "react";
import styles from "./CustomerTable.module.css";

import {
  FaSearch,
  FaEye,
  FaTrash,
  FaFilter,
  FaDownload,
} from "react-icons/fa";

import CustomerModal from "../CustomerModal/CustomerModal";

const customers = [
  {
    id: 1,
    name: "Kirthika",
    email: "kirthika@gmail.com",
    phone: "9876543210",
    bookings: 5,
    spent: "₹25,000",
    memberSince: "12 May 2026",
    image: "https://i.pravatar.cc/150?img=32",
  },
  {
    id: 2,
    name: "John Doe",
    email: "john@example.com",
    phone: "9876501234",
    bookings: 4,
    spent: "₹18,000",
    memberSince: "15 May 2026",
    image: "https://i.pravatar.cc/150?img=12",
  },
  {
    id: 3,
    name: "Arun Kumar",
    email: "arun@example.com",
    phone: "9876598765",
    bookings: 6,
    spent: "₹32,500",
    memberSince: "20 Apr 2026",
    image: "https://i.pravatar.cc/150?img=15",
  },
  {
    id: 4,
    name: "Priya Sharma",
    email: "priya@example.com",
    phone: "9876549876",
    bookings: 3,
    spent: "₹15,000",
    memberSince: "02 May 2026",
    image: "https://i.pravatar.cc/150?img=25",
  },
  {
    id: 5,
    name: "Rahul Verma",
    email: "rahul@example.com",
    phone: "9876512345",
    bookings: 7,
    spent: "₹41,000",
    memberSince: "18 Apr 2026",
    image: "https://i.pravatar.cc/150?img=20",
  },
];

function CustomerTable() {
  const [searchTerm, setSearchTerm] = useState("");

  const [selectedCustomer, setSelectedCustomer] =
    useState(null);

  const [showModal, setShowModal] = useState(false);

  const filteredCustomers = customers.filter(
    (customer) =>
      customer.name
        .toLowerCase()
        .includes(searchTerm.toLowerCase()) ||
      customer.email
        .toLowerCase()
        .includes(searchTerm.toLowerCase()) ||
      customer.phone.includes(searchTerm)
  );

  const handleView = (customer) => {
    setSelectedCustomer(customer);
    setShowModal(true);
  };

  const handleDelete = (id) => {
    alert(`Delete Customer ID: ${id}`);
  };

  return (
    <>
      <div className={styles.tableCard}>
        {/* Top Section */}

        <div className={styles.tableTop}>
          <div className={styles.searchBox}>
            <FaSearch />

            <input
              type="text"
              placeholder="Search customers..."
              value={searchTerm}
              onChange={(e) =>
                setSearchTerm(e.target.value)
              }
            />
          </div>

          <div className={styles.actions}>
            <select>
              <option>All Customers</option>
              <option>VIP Customers</option>
              <option>Regular Customers</option>
            </select>

            <button>
              <FaFilter />
              Filter
            </button>

            <button>
              <FaDownload />
              Export
            </button>
          </div>
        </div>

        {/* Table */}

        <div className={styles.tableWrapper}>
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Bookings</th>
                <th>Total Spent</th>
                <th>Member Since</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredCustomers.map((customer) => (
                <tr key={customer.id}>
                  <td>
                    <div className={styles.userInfo}>
                      <img
                        src={customer.image}
                        alt={customer.name}
                      />

                      <span>{customer.name}</span>
                    </div>
                  </td>

                  <td>{customer.email}</td>

                  <td>{customer.phone}</td>

                  <td className={styles.bookingCount}>
                    {customer.bookings}
                  </td>

                  <td className={styles.totalSpent}>
                    {customer.spent}
                  </td>

                  <td>{customer.memberSince}</td>

                  <td>
                    <div className={styles.actionBtns}>
                      <button
                        className={styles.viewBtn}
                        onClick={() =>
                          handleView(customer)
                        }
                      >
                        <FaEye />
                      </button>

                      <button
                        className={styles.deleteBtn}
                        onClick={() =>
                          handleDelete(customer.id)
                        }
                      >
                        <FaTrash />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Footer */}

        
      </div>

      {/* Customer Details Modal */}

      <CustomerModal
        isOpen={showModal}
        customer={selectedCustomer}
        onClose={() => setShowModal(false)}
      />
    </>
  );
}

export default CustomerTable;