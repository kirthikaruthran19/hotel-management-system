import styles from "./Customers.module.css";

import Sidebar from "../../../admin-components/Sidebar/Sidebar";
import Topbar from "../../../admin-components/Topbar/Topbar";

import CustomerStats from "../../../admin-components/CustomerStats/CustomerStats";
import CustomerTable from "../../../admin-components/CustomerTable/CustomerTable";
import CustomerDetails from "../../../admin-components/CustomerDetails/CustomerDetails";

function Customers() {
  return (
    <div className={styles.layout}>
      
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div className={styles.mainContent}>

        {/* Topbar */}
        <Topbar
          title="Customers Management"
          subtitle="Dashboard > Customers"
        />

        {/* Statistics Cards */}
        <CustomerStats />

        {/* Content Section */}
        <div className={styles.contentGrid}>

          {/* Left Side */}
          <div className={styles.leftSection}>
            <CustomerTable />
          </div>

          

        </div>

      </div>
    </div>
  );
}

export default Customers;