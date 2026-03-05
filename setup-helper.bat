@echo off
echo ========================================
echo MongoDB Atlas and TMDB Setup Helper
echo ========================================
echo.

echo Opening MongoDB Atlas signup page...
start "" "https://www.mongodb.com/atlas"

echo Opening TMDB signup page...
start "" "https://www.themoviedb.org/"

echo.
echo Setup Instructions:
echo 1. Create MongoDB Atlas account (browser opened)
echo 2. Create TMDB account (browser opened) 
echo 3. Follow the guides in:
echo    - mongodb-setup-guide.txt
echo    - tmdb-setup-guide.txt
echo 4. Update your .env file with actual credentials
echo 5. Restart the application
echo.

pause