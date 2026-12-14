@echo off
chcp 65001 >nul
echo ===================================================
echo   Vozes de Crateus - Configuracao e Inicializacao
echo ===================================================
echo.

:: Adiciona pastas padrao do Node.js ao PATH temporario caso ainda nao esteja reconhecido
where node >nul 2>nul
if %errorlevel% neq 0 (
    if exist "C:\Program Files\nodejs\node.exe" (
        set "PATH=C:\Program Files\nodejs;%PATH%"
    ) else if exist "%LOCALAPPDATA%\Programs\nodejs\node.exe" (
        set "PATH=%LOCALAPPDATA%\Programs\nodejs;%PATH%"
    )
)

where node >nul 2>nul
if %errorlevel% neq 0 (
    echo [ERRO] O Node.js ainda nao esta instalado neste computador.
    echo.
    echo Siga estes passos:
    echo   1. Acesse: https://nodejs.org/
    echo   2. Baixe e instale a versao LTS (recomendada).
    echo   3. Feche todas as janelas do Visual Studio / terminal e abra novamente.
    echo   4. Execute este arquivo iniciar.bat de novo.
    echo.
    pause
    exit /b 1
)

if not exist ".env.local" (
    echo [1/3] Criando arquivo .env.local a partir do .env.example...
    copy ".env.example" ".env.local" >nul
    echo       Lembre-se de editar .env.local e colocar sua GEMINI_API_KEY se desejar usar a IA.
) else (
    echo [1/3] Arquivo .env.local ja existe.
)

if not exist "node_modules\.bin\vite.cmd" (
    echo [2/3] Instalando dependencias com npm install...
    call npm.cmd install --legacy-peer-deps
    if %errorlevel% neq 0 (
        echo.
        echo [ERRO] Falha ao instalar as dependencias.
        echo Verifique sua conexao com a internet e tente novamente.
        pause
        exit /b 1
    )
) else (
    echo [2/3] Dependencias ja instaladas.
)

echo [3/3] Iniciando o aplicativo em http://localhost:3000 ...
echo       Pressione Ctrl+C para encerrar o servidor.
echo.
call npm.cmd run dev
pause
