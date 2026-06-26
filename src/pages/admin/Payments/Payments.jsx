import styles from "./Payments.module.css";

import Sidebar from "../../../admin-components/Sidebar/Sidebar";
import Topbar from "../../../admin-components/Topbar/Topbar";

import PaymentStats from "../../../admin-components/Payments/PaymentStats/PaymentStats";
import PaymentsTable from "../../../admin-components/Payments/PaymentsTable/PaymentsTable";
import RevenueOverview from "../../../admin-components/Payments/RevenueOverview/RevenueOverview";
import PaymentMethods from "../../../admin-components/Payments/PaymentMethods/PaymentMethods";
import RecentRefunds from "../../../admin-components/Payments/RecentRefunds/RecentRefunds";

function Payments() {
  return (
    <div className={styles.paymentsLayout}>
      
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div className={styles.paymentsMain}>

        {/* Topbar */}
        <Topbar
          title="Payments Management"
          subtitle="Dashboard > Payments"
        />

        {/* Payment Statistics */}
        <PaymentStats />

        {/* Full Width Payments Table */}
        <div className={styles.tableSection}>
          <PaymentsTable />
        </div>

        {/* Bottom Cards */}
        <div className={styles.bottomCards}>

          <RevenueOverview />

          <PaymentMethods />

          <RecentRefunds />

          {/* Future Reports Card */}
          <div className={styles.futureCard}>
            <h3>Payment Reports</h3>

            <div className={styles.reportItem}>
              GST Reports
            </div>

            <div className={styles.reportItem}>
              Monthly Revenue
            </div>

            <div className={styles.reportItem}>
              Refund Analytics
            </div>

            <div className={styles.reportItem}>
              Export Reports
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}

export default Payments;