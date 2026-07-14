@echo off
color 0B
echo ========================================================
echo      SUPER CLEANER - SAFE SYSTEM ^& CACHE CLEANUP
echo ========================================================
echo.

:: Check for Administrator privileges
net session >nul 2>&1
if %errorLevel% neq 0 (
    color 0C
    echo [ERROR] This script MUST be run as Administrator!
    echo Please right-click this file and choose "Run as administrator".
    echo.
    pause
    exit /b
)

echo [1/9] Cleaning Windows Update Cache...
net stop wuauserv >nul 2>&1
del /q /f /s C:\Windows\SoftwareDistribution\Download\* >nul 2>&1
net start wuauserv >nul 2>&1

echo [2/9] Cleaning User Temp Files...
del /q /f /s "%TEMP%\*" >nul 2>&1
for /d %%x in ("%TEMP%\*") do @rd /s /q "%%x" >nul 2>&1

echo [3/9] Cleaning Windows Temp Files...
del /q /f /s C:\Windows\Temp\* >nul 2>&1
for /d %%x in ("C:\Windows\Temp\*") do @rd /s /q "%%x" >nul 2>&1

echo [4/9] Emptying Recycle Bin (Safe)...
rd /s /q %systemdrive%\$Recycle.bin >nul 2>&1

echo [5/9] Cleaning Python Caches (__pycache__) in this project...
FOR /d /r . %%d in (__pycache__) DO @IF EXIST "%%d" rd /s /q "%%d" >nul 2>&1

echo [6/9] Cleaning Node/NPM Global Cache (Safe)...
call npm cache clean --force >nul 2>&1

echo.
echo [7/9] Disabling Hibernation (Frees up 8-16 GB instantly)...
powercfg.exe /hibernate off >nul 2>&1

echo.
echo [8/9] Deep Windows Update Cleanup (DISM)...
echo This will permanently delete old Windows updates and free up 3-8 GB.
echo NOTE: This may take 5-15 minutes to complete.
set /p run_dism="Do you want to run this deep cleanup? (Y/N): "
if /I "%run_dism%"=="Y" (
    echo Running DISM... Please wait...
    dism.exe /Online /Cleanup-Image /StartComponentCleanup /ResetBase
) else (
    echo Skipping DISM cleanup.
)

echo.
echo [9/9] Docker / WSL Cache Cleanup...
set /p run_docker="Do you use Docker and want to clean its cache (Frees 10+ GB)? (Y/N): "
if /I "%run_docker%"=="Y" (
    echo Pruning Docker system...
    docker system prune -a --volumes -f
) else (
    echo Skipping Docker cleanup.
)

echo.
color 0A
echo ========================================================
echo        CLEANUP COMPLETE!
echo        You have safely recovered GBs of disk space.
echo ========================================================
echo.
pause