# CalcPro - Modern Web Calculator

A responsive and feature-rich web calculator built with Python, Django, HTML, CSS, JavaScript, and Bootstrap.

## Features
- **Modern UI**: Sleek, glassmorphic design that looks great on all devices.
- **Scientific Operations**: Built-in support for trigonometric functions, logarithms, and powers.
- **Dark Mode**: Easily toggle between dark and light themes (preference saved).
- **Calculation History**: All calculations are saved persistently using SQLite.
- **Export Data**: Download your history in CSV or PDF format.
- **Keyboard Shortcuts**: Full support for physical keyboard input for faster calculations.

## Installation & Setup

1. **Clone the repository** (or navigate to the project directory):
   ```bash
   cd CalcPro
   ```

2. **Create a Virtual Environment (Optional but recommended)**
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows use `venv\Scripts\activate`
   ```

3. **Install Dependencies**
   ```bash
   pip install -r requirements.txt
   ```

4. **Apply Database Migrations**
   ```bash
   python manage.py makemigrations
   python manage.py migrate
   ```

5. **Run the Development Server**
   ```bash
   python manage.py runserver
   ```

6. **Open in Browser**
   Navigate to `http://127.0.0.1:8000/`

## Project Structure
The project follows a standard Django architecture with a dedicated `calculator` app handling logic, views, and database interactions.

- `calculator/`: Core application containing models and views.
- `templates/`: HTML templates utilizing Bootstrap 5.
- `static/`: Custom CSS and JavaScript for interactivity and styling.

## Technologies Used
- **Backend**: Python 3, Django 4.x
- **Database**: SQLite
- **Frontend**: HTML5, CSS3, JavaScript (Vanilla), Bootstrap 5
- **Exporting**: ReportLab (PDF), Python CSV module
