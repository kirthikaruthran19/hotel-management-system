import "./AddOnServices.css";

function AddOnServices({
  bookingData,
  setBookingData,
}) {
  const services = [
    ["Breakfast", 500],
    ["Airport Pickup", 1000],
    ["Spa Package", 1500],
    ["Extra Bed", 800],
    ["Late Checkout", 600],
  ];

  return (
    <section className="booking-addon-section">

      <div className="booking-addon-container">

        <h2 className="booking-addon-title">
          5. ADD-ON SERVICES
        </h2>

        <div className="booking-addon-list">

          {services.map((service, index) => (
            <label
              key={index}
              className="booking-addon-item"
            >
              <div>
                <input
                  type="checkbox"
                  checked={bookingData.addOns.some(
                    (item) => item.name === service[0]
                  )}
                  onChange={(e) => {

                    if (e.target.checked) {

                      setBookingData({
                        ...bookingData,
                        addOns: [
                          ...bookingData.addOns,
                          {
                            name: service[0],
                            price: service[1],
                          },
                        ],
                      });

                    } else {

                      setBookingData({
                        ...bookingData,
                        addOns: bookingData.addOns.filter(
                          (item) => item.name !== service[0]
                        ),
                      });

                    }

                  }}
                />
                <span>{service[0]}</span>
              </div>

              <strong>+ ₹{service[1]}</strong>
            </label>
          ))}

        </div>

        <div className="booking-addon-note">

          <h4>
            ✓ Add more comfort to your stay
          </h4>

          <p>
            Choose any add-on services you need
          </p>

        </div>

      </div>

    </section>
  );
}

export default AddOnServices;