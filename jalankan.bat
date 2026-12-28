@echo off
setlocal
chcp 65001 >nul
title Psikotes Diri ^& Konseling Online
cd /d "%~dp0"

echo ==================================================
echo   Psikotes Diri ^& Konseling Online - Demo
echo ==================================================
echo.

where node >nul 2>nul
if errorlevel 1 (
  echo [X] Node.js tidak ditemukan. Instal dari https://nodejs.org lalu jalankan lagi.
  pause
  exit /b 1
)

if not exist "node_modules" (
  echo [*] Memasang dependensi, hanya sekali...
  call npm install
  if errorlevel 1 (
    echo [X] Gagal memasang dependensi.
    pause
    exit /b 1
  )
)

if not exist "logs" mkdir "logs"
set "LOG=logs\dev.log"

set "RUNNING_PORT="
powershell -NoProfile -Command "$root = (Get-Location).Path; $p = Get-CimInstance Win32_Process | Where-Object { $_.Name -eq 'node.exe' -and $_.CommandLine -like ('*' + $root + '*') -and $_.CommandLine -match ' -p \d+' } | Select-Object -First 1; if ($p -and $p.CommandLine -match ' -p (\d+)') { Write-Output $Matches[1] }" > "%TEMP%\psikotes-port.txt"
set /p RUNNING_PORT=<"%TEMP%\psikotes-port.txt"
del "%TEMP%\psikotes-port.txt" >nul 2>nul
if defined RUNNING_PORT goto alreadyrunning
goto freshstart

:alreadyrunning
echo [*] Website sudah berjalan di http://localhost:%RUNNING_PORT%
echo     Membuka browser ke server yang sudah aktif.
echo     Untuk menghentikan, tutup jendela terminal server tersebut.
if not defined NO_BROWSER start "" "http://localhost:%RUNNING_PORT%"
ping -n 3 127.0.0.1 >nul
exit /b 0

:freshstart

set "PORT=3000"
:checkport
netstat -ano | findstr /r /c:":%PORT% .*LISTENING" >nul
if errorlevel 1 goto portfound
set /a PORT+=1
if %PORT% lss 3020 goto checkport
:portfound

echo [*] Website: http://localhost:%PORT%
echo     Biarkan jendela ini tetap terbuka selama website dipakai.
echo     Menutup jendela ini akan mematikan server.
echo     Tekan Ctrl+C untuk menghentikan server.
echo.

if not defined NO_BROWSER start "" /b powershell -NoProfile -WindowStyle Hidden -Command "Start-Sleep -Seconds 7; Start-Process 'http://localhost:%PORT%'"

echo. >> "%LOG%"
echo ==== [%date% %time%] server mulai di port %PORT% ==== >> "%LOG%"
call npm run dev -- -p %PORT% >> "%LOG%" 2>&1
set "CODE=%errorlevel%"
echo ==== [%date% %time%] server berhenti, kode %CODE% ==== >> "%LOG%"

echo.
echo [*] Server berhenti dengan kode %CODE%.
echo     Log terakhir ^(logs\dev.log^):
echo --------------------------------------------------
powershell -NoProfile -Command "Get-Content -Path 'logs\dev.log' -Tail 30"
echo --------------------------------------------------
pause
