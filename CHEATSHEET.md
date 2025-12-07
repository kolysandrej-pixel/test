# ⚡ Шпаргалка по деплою - Notos AI

**Копируйте команды и действия отсюда для быстрого деплоя.**

---

## 📦 Полный список файлов для скачивания

### Обязательные файлы:

```
✅ package.json
✅ vite.config.ts
✅ tsconfig.json
✅ tsconfig.node.json
✅ index.html
✅ main.tsx
✅ App.tsx
✅ vercel.json
✅ .gitignore
```

### Обязательные папки:

```
✅ /components/landing/ (все 18 файлов)
✅ /components/figma/ (ImageWithFallback.tsx)
✅ /styles/ (globals.css)
```

### Опциональные (для UI):

```
⚪ /components/ui/ (все файлы)
```

---

## 🌐 Быстрые ссылки

| Сервис | URL | Нужен для |
|--------|-----|-----------|
| **GitHub** | https://github.com | Хранение кода |
| **Vercel** | https://vercel.com | Хостинг |
| **VS Code** | https://code.visualstudio.com | Редактор (опц.) |
| **Git** | https://git-scm.com | Команды (опц.) |

---

## 🚀 Деплой через веб-интерфейс (без Git)

### 1. GitHub

```
1. Зайти на github.com
2. Нажать "+" → "New repository"
3. Название: notos-ai-landing
4. Нажать "Create repository"
5. Нажать "uploading an existing file"
6. Перетащить все файлы
7. Commit message: "Initial commit"
8. Нажать "Commit changes"
```

### 2. Vercel

```
1. Зайти на vercel.com
2. "Continue with GitHub"
3. "Add New..." → "Project"
4. Выбрать "notos-ai-landing"
5. Нажать "Import"
6. Нажать "Deploy"
7. Ждать 1-2 минуты
8. Скопировать ссылку
```

### 3. Tilda

```
1. Создать страницу
2. Добавить блок T123
3. Вставить код (см. ниже)
4. Опубликовать
```

---

## 💻 Деплой через Git (для опытных)

```bash
# Клонировать/перейти в папку
cd notos-ai-landing

# Инициализация
git init
git add .
git commit -m "Initial commit"

# Подключить GitHub (замените URL!)
git remote add origin https://github.com/USERNAME/notos-ai-landing.git

# Отправить
git branch -M main
git push -u origin main

# Дальше Vercel сам задеплоит
```

---

## 📋 Код для Tilda

### Вариант 1: Полная страница

```html
<!DOCTYPE html>
<html style="height: 100%; margin: 0; padding: 0;">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
</head>
<body style="height: 100%; margin: 0; padding: 0; overflow: hidden;">
    <iframe 
        src="https://ВАШ-САЙТ.vercel.app"
        style="border: none; width: 100%; height: 100vh; display: block;"
    ></iframe>
</body>
</html>
```

### Вариант 2: Блок на странице

```html
<div style="width: 100%; margin: 0; padding: 0;">
    <iframe 
        src="https://ВАШ-САЙТ.vercel.app" 
        width="100%" 
        height="5000"
        frameborder="0"
        style="border: none; display: block;"
    ></iframe>
</div>
```

**Замените** `ВАШ-САЙТ.vercel.app` на вашу реальную ссылку!

---

## 🔄 Как обновить лендинг

### Через GitHub веб-интерфейс:

```
1. Зайти в репозиторий
2. Найти нужный файл
3. Нажать "Edit" (иконка карандаша)
4. Внести изменения
5. "Commit changes"
6. Vercel автоматически пересоберет (1-2 мин)
```

### Через Git:

```bash
# Внести изменения в файлы
# Затем:
git add .
git commit -m "Update: описание"
git push

# Vercel автообновится
```

---

## 🎯 Структура компонентов

```
Hero          → Главный экран
Capacity      → Мощности
UseCases      → Кейсы
CallDemo      → Демо с номером ⭐
Benefits      → Преимущества
Economics     → Экономика
HowItWorks    → Как работает
Pricing       → Тарифы
ContactForm   → Форма
Footer        → Подвал
```

---

## 🎨 Цвета проекта

```css
Синий акцент:  #2563EB
Белый фон:     #FFFFFF
Текст темный:  #1F2937
Текст серый:   #6B7280
Фон светлый:   #F9FAFB
Голубой свет:  #DBEAFE
```

---

## 🔍 Частые проблемы

| Проблема | Решение |
|----------|---------|
| **Build failed** | Проверьте package.json загружен |
| **Пустая страница** | Проверьте main.tsx и App.tsx |
| **404 Not Found** | Проверьте ссылку Vercel |
| **Не влезает в iframe** | Увеличьте height до 6000-7000 |
| **Permission denied** | Используйте HTTPS вместо SSH |

---

## ⌨️ Полезные Git команды

```bash
# Статус
git status

# Добавить все
git add .

# Коммит
git commit -m "Сообщение"

# Отправить
git push

# Получить изменения
git pull

# История
git log --oneline

# Откатить изменения
git reset --hard HEAD~1
```

---

## 📊 Размеры и цифры в лендинге

```
Мощность:       280,000 звонков/мес
Тариф мин:      3,000 ₽
Тариф макс:     750,000 ₽
Экономия:       68%
Рост обработки: 3x
Работа:         24/7
```

---

## 📱 Брейкпоинты адаптива

```
Mobile:    < 640px
Tablet:    640px - 1024px
Desktop:   > 1024px
```

---

## 🆘 Где искать помощь

```
Общие вопросы       → START_HERE.md
Деплой подробно     → DEPLOY_INSTRUCTIONS.md
Быстрый деплой      → QUICK_START.md
Код для Tilda       → TILDA_IFRAME_CODE.html
Git команды         → GIT_COMMANDS.md
Полный индекс       → INDEX.md
```

---

## ✅ Мини-чеклист

```
□ Скачал файлы
□ Создал GitHub репозиторий
□ Загрузил код
□ Зарегистрировался на Vercel
□ Задеплоил
□ Получил ссылку
□ Встроил в Tilda
□ Протестировал
```

---

## 🎓 3 уровня деплоя

### Новичок (веб-интерфейс):
```
GitHub (загрузка файлов)
   ↓
Vercel (импорт + deploy)
   ↓
Tilda (iframe)
```

### Опытный (Git):
```
git push
   ↓
Vercel (авто-деплой)
   ↓
Готово
```

### Профи (CI/CD):
```
git push → GitHub Actions → Vercel → Production
```

---

## 💡 Лайфхаки

1. **Закладка Vercel** - всегда под рукой
2. **Ctrl+F в START_HERE.md** - быстрый поиск
3. **Vercel CLI** - `npm i -g vercel` для деплоя из терминала
4. **Preview Deploys** - каждый PR = отдельный превью
5. **Environment Variables** - храните API ключи в Vercel

---

## 📞 Экстренная помощь

**Не работает?**

1. Откройте Vercel → Deployments
2. Кликните на последний деплой
3. Посмотрите логи (Build Logs)
4. Скопируйте текст ошибки
5. Гуглите или спросите в Discord Vercel

**Все еще не работает?**

→ Создайте новый проект в Vercel и попробуйте снова

---

## 🎉 Готово!

**Этого достаточно для деплоя!**

Если нужно больше деталей → **[START_HERE.md](./START_HERE.md)**

---

*Шпаргалка v1.0 | Декабрь 2025*
