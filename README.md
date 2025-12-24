# 🎮 Камень, Ножницы, Бумага

Полноценное приложение для Android с веб-интерфейсом и серверной частью.

## 📋 Оглавление
1. [Структура проекта](#структура-проекта)
2. [Требования](#требования)
3. [Запуск Frontend (веб-часть)](#запуск-frontend-веб-часть)
4. [Запуск Backend (сервер)](#запуск-backend-сервер)
5. [Установка на Android через Android Studio](#установка-на-android-через-android-studio)
6. [Решение проблем](#решение-проблем)

---

## 📂 Структура проекта

```
kmnwebandroid/
├── src/                    # Frontend (React + Vite)
├── backend/                # Backend (Kotlin + Ktor)
├── android/                # Android-приложение (Capacitor)
├── package.json            # Зависимости Frontend
├── capacitor.config.ts     # Настройки Capacitor
└── README.md               # Этот файл
```

---

## 💻 Требования

### Для Frontend:
- **Node.js** 18+ ([скачать](https://nodejs.org/))
- **npm** (устанавливается вместе с Node.js)

### Для Backend:
- **JDK 17+** (Java Development Kit)
- **Android Studio** или **IntelliJ IDEA**

### Для Android-приложения:
- **Android Studio** (последняя версия)
- **Android SDK** (устанавливается через Android Studio)
- **Телефон Android** с включенной отладкой по USB

---

## ⚛️ Запуск Frontend (веб-часть)

Frontend — это веб-интерфейс игры на React.

### Через терминал:

```bash
# Перейти в корень проекта
cd /путь/к/kmnwebandroid

# Установить зависимости (только первый раз)
npm install

# Запустить сервер разработки
npm run dev
```

После запуска откройте в браузере: **http://localhost:5173**

### Через Android Studio:

1. Откройте **Terminal** внизу Android Studio.
2. Убедитесь, что вы в корне проекта (не в `backend` и не в `android`).
3. Выполните:
   ```bash
   npm run dev
   ```

---

## 🐘 Запуск Backend (сервер)

Backend — это сервер на Kotlin, который обрабатывает игровую логику.

### Через Android Studio (рекомендуется):

1. **Откройте папку `backend`:**
   - `File` → `Open`
   - Выберите папку `backend` (не корень проекта!)
   - Нажмите `Open`

2. **Дождитесь синхронизации Gradle** (внизу будет индикатор).

3. **Запустите сервер:**
   - Откройте файл `src/main/kotlin/com/example/kmn/Application.kt`
   - Нажмите зеленый треугольник ▶️ рядом с `fun main()`
   - Или выберите конфигурацию `ApplicationKt` вверху и нажмите Run

4. **Готово!** Когда в консоли появится `Responding at http://0.0.0.0:8080` — сервер работает.

### Через терминал:

```bash
cd backend
chmod +x gradlew    # Только для macOS/Linux
./gradlew run       # macOS/Linux
gradlew.bat run     # Windows
```

---

## 📱 Установка на Android через Android Studio

Это превращает веб-приложение в настоящий APK файл.

### Шаг 1: Подготовка (только первый раз)

```bash
# В корне проекта (kmnwebandroid)
npm install                           # Установить зависимости
npm run build                         # Собрать Frontend
npx cap sync android                  # Синхронизировать с Android
```

### Шаг 2: Открыть Android-проект

1. Откройте **Android Studio**.
2. Нажмите `File` → `Open`.
3. Выберите папку **`android`** внутри проекта:
   ```
   /путь/к/kmnwebandroid/android
   ```
4. Нажмите `Open`.
5. Дождитесь окончания синхронизации Gradle (внизу будет прогресс-бар).

### Шаг 3: Подготовка телефона

На вашем Android-телефоне:

1. **Включите режим разработчика:**
   - Настройки → О телефоне → Версия MIUI (или "Номер сборки")
   - Нажмите **7 раз подряд**
   - Появится сообщение "Вы стали разработчиком"

2. **Включите отладку по USB:**
   - Настройки → Расширенные настройки → Для разработчиков
   - Включите: ✅ **Отладка по USB**
   - Включите: ✅ **Установка через USB** ← ВАЖНО!

3. **Подключите телефон** к компьютеру USB-кабелем.

4. На телефоне появится запрос "Разрешить отладку по USB?" — нажмите **Разрешить**.

### Шаг 4: Запуск на телефоне

1. В Android Studio вверху выберите ваш телефон в списке устройств.
2. Нажмите зеленую кнопку **Run ▶️**.
3. Дождитесь сборки (первый раз может занять несколько минут).
4. Приложение автоматически установится и запустится на телефоне!

### Шаг 5: После изменений в коде

Если вы изменили Frontend (файлы в `src/`):

```bash
npm run build                 # Пересобрать Frontend
npx cap copy android          # Скопировать в Android-проект
```

Затем снова нажмите Run ▶️ в Android Studio.

---

## 🛠️ Решение проблем

### Ошибка: "INSTALL_FAILED_USER_RESTRICTED"
**Причина:** Телефон запретил установку через USB.  
**Решение:** На телефоне включите "Установка через USB" в настройках разработчика.

### Ошибка: "Module not specified" в Android Studio
**Причина:** Открыта неправильная папка.  
**Решение:** Закройте проект и откройте именно папку `backend` (для сервера) или `android` (для приложения).

### Ошибка: "Could not find or load main class org.gradle.wrapper.GradleWrapperMain"
**Причина:** Отсутствует файл gradle-wrapper.jar.  
**Решение:** Установите Gradle глобально (`brew install gradle` на macOS) и выполните `gradle wrapper` в папке проекта.

### Ошибка: "Address already in use" (порт 8080 занят)
**Причина:** Backend уже запущен или порт занят другой программой.  
**Решение:** Остановите предыдущий процесс или измените порт в `Application.kt`.

### Кнопка Run серая / не активна
**Причина:** Gradle еще не завершил синхронизацию.  
**Решение:** Дождитесь окончания процесса внизу или нажмите "Sync Project with Gradle Files" (иконка слона со стрелками).

### Android SDK path not specified
**Причина:** Android Studio не знает, где установлен Android SDK.  
**Решение:** 
1. Откройте `File` → `Settings` → `Languages & Frameworks` → `Android SDK`
2. Укажите путь или нажмите "Edit" чтобы установить SDK
3. Стандартный путь на macOS: `/Users/ВашеИмя/Library/Android/sdk`

---

## 📚 Дополнительные команды

```bash
# Собрать APK файл (без установки)
cd android && ./gradlew assembleDebug
# APK будет в: android/app/build/outputs/apk/debug/app-debug.apk

# Очистить и пересобрать
npm run build && npx cap sync android

# Открыть Android-проект в Android Studio из терминала
npx cap open android
```

---

## 👩‍💻 Авторы

- **Куртякова Маргарита**
- **Разумова Алина**

Студентки группы ОИСТ-32

---

*Версия 1.0.0 (2025)*