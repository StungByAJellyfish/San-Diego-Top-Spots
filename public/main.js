$(document).ready(function () {
    $.getJSON("data.json", function (data) {
        
        const map = L.map('map').setView([32.7157, -117.1611], 8);
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '&copy; OpenStreetMap contributors'
        }).addTo(map);

        const tbody = $("#sanDiegoTable tbody");
        data.forEach(spot => {
            const lat = spot.location[0];
            const long = spot.location[1];
            const mapURL = `https://www.google.com/maps?q=${lat},${long}`;
            const row = `<tr>
                <td>${spot.name}</td>
                <td>${spot.description}</td>
                <td>
                    <a href="${mapURL}" target="_blank">Open in Google Maps</a>
                </td>
            </tr>`;
            tbody.append(row);

            const marker = L.marker([lat, long]).addTo(map);

            marker.bindTooltip(`<strong>${spot.name}</strong><br>${spot.description}`,
                { permanent: false, direction: 'top' }
            );
        });
    });
});
