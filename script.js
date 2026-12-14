
let bookings = JSON.parse(localStorage.getItem("bookings") || "[]");

const form = document.getElementById("bookingForm");
const list = document.getElementById("bookingList");
const message = document.getElementById("message");

function displayBookings() {
    list.innerHTML = "";

    bookings.forEach((booking, index) => {
        let row = document.createElement("tr");

        row.innerHTML = `
            <td>${booking.name}</td>
            <td>${booking.resource}</td>
            <td>${booking.date}</td>
            <td><button type="button" onclick="cancelBooking(${index})">Cancel</button></td>
        `;

        list.appendChild(row);
    });
}

function saveBookings() {
    localStorage.setItem("bookings", JSON.stringify(bookings));
    displayBookings();
}

form.addEventListener("submit", function(event) {
    event.preventDefault();

    let name = document.getElementById("name").value.trim();
    let resource = document.getElementById("resource").value;
    let date = document.getElementById("date").value;

    if (!name || !date) {
        message.textContent = "Please enter all details!";
        return;
    }

    let alreadyBooked = bookings.some(booking =>
        booking.resource === resource &&
        booking.date === date
    );

    if (alreadyBooked) {
        message.textContent = "Resource already booked for this date!";
        return;
    }

    bookings.push({
        name: name,
        resource: resource,
        date: date
    });

    saveBookings();

    message.textContent = "Booking successful!";

    form.reset();
});

function cancelBooking(index) {
    bookings.splice(index, 1);
    saveBookings();
    message.textContent = "Booking cancelled successfully!";
}

displayBookings();
