# PHP Backend Examples for NCBII Portal

Because this is a frontend-only design prototype, it cannot run PHP directly here. However, I have written the actual PHP backend code for you!

## How to use these files:

1. Download the `php_backend` folder to your computer.
2. Install a local server like **XAMPP** or **WAMP**.
3. Place this folder inside the `htdocs` (XAMPP) or `www` (WAMP) directory.
4. Open **phpMyAdmin** (`http://localhost/phpmyadmin`) and import the `client/src/lib/mysql_database_example.sql` file to create your database.
5. In your frontend React code, when you are ready, you will replace the `localStorage` logic with `fetch()` requests pointing to these PHP files.

### Included files:
- `db_connect.php`: Connects to your MySQL database securely using PDO.
- `signup.php`: Creates new users, hashes their passwords securely, and sets up empty profiles.
- `login.php`: Verifies emails and passwords against the hashed values in the database.
- `get_student_data.php`: Joins user profiles, grades, and attendance together using a `student_id`.

You can take these files and use them as the foundation for your real backend server!