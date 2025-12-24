#!/bin/bash

# Функция для завершения процессов при выходе (Ctrl+C)
cleanup() {
    echo ""
    echo "🛑 Останавливаем серверы..."
    # Убиваем все фоновые процессы этой оболочки
    kill $(jobs -p) 2>/dev/null
    exit
}

# Перехватываем сигнал прерывания (Ctrl+C)
trap cleanup SIGINT

echo "🚀 Запуск проекта KMN..."

# 1. Запуск Backend (в фоновом режиме)
echo "🐘 Запускаем Backend (Gradle)..."
cd backend
# Делаем gradlew исполняемым на всякий случай
chmod +x gradlew
# Запускаем и скрываем лишний вывод, чтобы не мешал фронтенду, но ошибки оставляем
./gradlew run > /dev/null 2>&1 &
BACKEND_PID=$!
cd ..

echo "⏳ Ждем запуска сервера (5 сек)..."
sleep 5

# 2. Запуск Frontend
echo "⚛️ Запускаем Frontend..."
echo "🌍 Откройте в браузере: http://localhost:5173"
npm run dev

# Если npm run dev завершится, скрипт дойдет сюда
wait $BACKEND_PID
