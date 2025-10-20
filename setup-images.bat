@echo off
echo Setting up images for vanilla-game...

REM Create public directory if it doesn't exist
if not exist "public" mkdir public

REM Copy images from template folder
copy "..\template\images.jpeg" "public\mental-health-stats.jpeg"
copy "..\template\images2.jpeg" "public\risk-groups.jpeg"
copy "..\template\images3.jpeg" "public\support-group.jpeg"

echo.
echo Images copied successfully!
echo You can now run the game with a local server.
pause
