import "./InvoiceDownload.css";
import {
  FaFilePdf,
  FaPrint,
} from "react-icons/fa";
import { MdEmail } from "react-icons/md";

function InvoiceDownload() {
  return (
    <section className="inv-section">

      <div className="inv-container">

        <h3 className="inv-title">
          13. INVOICE DOWNLOAD
        </h3>

        <p className="inv-subtitle">
          You can download or share your invoice for this booking.
        </p>

        <div className="inv-actions">

          <button className="inv-btn">
            <FaFilePdf className="inv-pdf" />
            DOWNLOAD INVOICE (PDF)
          </button>

          <button className="inv-btn">
            <FaPrint className="inv-print" />
            PRINT INVOICE
          </button>

          <button className="inv-btn">
            <MdEmail className="inv-email" />
            EMAIL INVOICE
          </button>

        </div>

      </div>

    </section>
  );
}

export default InvoiceDownload;