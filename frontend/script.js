function searchTrains() {
    const destination = document.getElementById('destination').value;
    
    if (!destination) {
        alert('Please enter a destination');
        return;
    }

    fetch(`http://localhost:5000/trains?destination=${destination}`)
        .then(response => response.json())
        .then(data => {
            const trainsList = document.getElementById('trains');
            trainsList.innerHTML = '';
            
            if (data.length === 0) {
                trainsList.innerHTML = '<p>No trains found</p>';
            } else {
                data.forEach(train => {
                    trainsList.innerHTML += `
                        <div class="train-item">
                            <p><strong>Train:</strong> ${train.name}</p>
                            <p><strong>Destination:</strong> ${train.destination}</p>
                            <p><strong>Time:</strong> ${train.time}</p>
                            <p><strong>ID:</strong> ${train.id}</p>
                        </div>
                    `;
                });
            }
            document.getElementById('trains-list').style.display = 'block';
        })
        .catch(error => console.error('Error:', error));
}

function bookTicket() {
    const userId = document.getElementById('user-id').value;
    const trainId = document.getElementById('train-id').value;

    if (!userId || !trainId) {
        alert('Please enter User ID and Train ID');
        return;
    }

    fetch('http://localhost:5000/book', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            user_id: userId,
            train_id: trainId
        })
    })
    .then(response => response.json())
    .then(data => {
        document.getElementById('booking-message').textContent = 
            `Booking Successful! Booking ID: ${data.booking_id}`;
    })
    .catch(error => console.error('Error:', error));
}