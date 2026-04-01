from flask import Flask, request, jsonify

app = Flask(__name__)

# Dummy data for trains, bookings, and users
trains = [
    {"id": 1, "name": "Express Train", "destination": "City A", "time": "10:00 AM"},
    {"id": 2, "name": "Local Train", "destination": "City B", "time": "11:00 AM"}
]

bookings = []
users = []

@app.route('/trains', methods=['GET'])
def search_trains():
    destination = request.args.get('destination')
    found_trains = [train for train in trains if train['destination'] == destination]
    return jsonify(found_trains), 200

@app.route('/book', methods=['POST'])
def book_ticket():
    data = request.json
    booking = {
        "user_id": data['user_id'],
        "train_id": data['train_id'],
        "booking_id": len(bookings) + 1
    }
    bookings.append(booking)
    return jsonify(booking), 201

@app.route('/users', methods=['POST'])
def register_user():
    data = request.json
    user = {
        "id": len(users) + 1,
        "name": data['name'],
        "email": data['email']
    }
    users.append(user)
    return jsonify(user), 201

if __name__ == '__main__':
    app.run(debug=True)