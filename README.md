# Weather App 🌦️

A Weather Application built using Django REST Framework, MySQL, HTML, CSS, and JavaScript.

This application allows users to search for weather information by city name and view current weather conditions through a simple and modern user interface.


## Application Screenshot

![Weather App Screenshot](screenshots/weather1-app.png)
![Weather App Screenshot](screenshots/weather2-app.png)


## Features

- Search weather by city name.
- Display current temperature.
- Display humidity and wind speed.
- Show weather descriptions.
- Dynamic weather images based on conditions.
- Display local time and date for the searched city.
- Recent city search history.
- Clear individual weather results.
- Clear recent search history.
- Responsive and modern user interface.
- Weather data stored in MySQL database.



## Technologies Used

### Backend
- Python
- Django
- Django REST Framework
- MySQL

### Frontend
- HTML
- CSS
- JavaScript

### API
- Open-Meteo Weather API
- Open-Meteo Geocoding API

### Tools
- VS Code
- MySQL Workbench
- Git
- GitHub



## Project Structure

```text
Weather_App/
│
├── config/
├── weather/
├── frontend/
│   ├── images/
│   ├── index.html
│   ├── style.css
│   └── script.js
│
├── manage.py
├── requirements.txt
├── .gitignore
└── README.md
```



## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/medariprasad-031/Weather-App.git
```

### 2. Open the project folder

```bash
cd Weather-App
```

### 3. Create a virtual environment

```bash
python -m venv venv
```

### 4. Activate the virtual environment (Windows)

```powershell
venv\Scripts\activate
```

### 5. Install dependencies

```bash
pip install -r requirements.txt
```

### 6. Configure environment variables

Create a `.env` file in the project root:

```env
DJANGO_SECRET_KEY=your_django_secret_key
DB_PASSWORD=your_mysql_password
```

### 7. Configure MySQL

Create a MySQL database named `weather_db`.

Update the database configuration in `config/settings.py` if needed.

### 8. Run database migrations

```bash
python manage.py migrate
```

### 9. Start the Django server

```bash
python manage.py runserver
```

### 10. Open the frontend

Open `frontend/index.html` using VS Code Live Server.




## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/weather/` | Retrieve weather search history |
| GET | `/api/weather/?city=Hyderabad` | Filter weather history by city |
| GET | `/api/weather/current/?city=Hyderabad` | Fetch current weather for a city |

### Example

```text
http://127.0.0.1:8000/api/weather/current/?city=Hyderabad
```




## Author

**Medari Prasad**

- GitHub: [medariprasad-031](https://github.com/medariprasad-031)
- LinkedIn: https://www.linkedin.com/in/medari-prasad-5b60a52b5

---

⭐ If you find this project useful, consider giving it a star!
