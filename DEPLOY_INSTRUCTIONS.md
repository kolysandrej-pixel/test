# 🚀 Инструкция по деплою на Vercel

## Шаг 1: Скачать проект

### Вариант А: Через интерфейс Figma Make (если доступно)
1. Найдите кнопку "Export" или "Download" в интерфейсе
2. Скачайте ZIP-архив с проектом
3. Распакуйте архив на компьютер

### Вариант Б: Скопировать файлы вручную
1. Создайте папку `notos-ai-landing` на компьютере
2. Скопируйте туда все файлы из этого проекта:
   - `package.json`
   - `vite.config.ts`
   - `tsconfig.json`
   - `tsconfig.node.json`
   - `index.html`
   - `main.tsx`
   - `App.tsx`
   - `.gitignore`
   - `vercel.json`
   - `README.md`
   - Папку `components/` (все подпапки и файлы)
   - Папку `styles/` с `globals.css`

---

## Шаг 2: Создать GitHub репозиторий

1. Зайдите на https://github.com
2. Войдите в аккаунт (или зарегистрируйтесь)
3. Нажмите кнопку "+" в правом верхнем углу → "New repository"
4. Заполните форму:
   - **Repository name**: `notos-ai-landing`
   - **Description**: "AI-ассистенты под ключ - Notos AI"
   - **Public** или **Private** (на ваш выбор)
   - ❌ **НЕ ставьте** галочки "Add README" и "Add .gitignore"
5. Нажмите **"Create repository"**

---

## Шаг 3: Загрузить код в GitHub

### Вариант А: Через веб-интерфейс (проще)

1. На странице созданного репозитория найдите текст:
   ```
   "…or create a new repository on the command line"
   ```
2. Чуть выше будет ссылка **"uploading an existing file"** - нажмите её
3. Перетащите ВСЕ файлы и папки в окно браузера
   - Убедитесь, что структура папок сохранена!
4. Внизу страницы напишите:
   - Commit message: `Initial commit`
5. Нажмите **"Commit changes"**

### Вариант Б: Через Git (если установлен)

```bash
# Перейдите в папку проекта
cd /путь/к/notos-ai-landing

# Инициализируйте Git
git init

# Добавьте все файлы
git add .

# Создайте коммит
git commit -m "Initial commit"

# Добавьте remote (замените YOUR_USERNAME и REPOSITORY_NAME)
git remote add origin https://github.com/YOUR_USERNAME/notos-ai-landing.git

# Отправьте код
git branch -M main
git push -u origin main
```

---

## Шаг 4: Деплой на Vercel

### 4.1 Регистрация

1. Зайдите на https://vercel.com
2. Нажмите **"Sign Up"** или **"Continue with GitHub"**
3. Авторизуйтесь через GitHub (это самый простой способ)
4. Разрешите Vercel доступ к вашим репозиториям

### 4.2 Импорт проекта

1. На главной странице Vercel нажмите **"Add New..."** → **"Project"**
2. Найдите репозиторий `notos-ai-landing` в списке
3. Нажмите **"Import"** напротив него

### 4.3 Настройки деплоя

Vercel автоматически определит настройки:
- **Framework Preset**: Vite
- **Build Command**: `npm run build`
- **Output Directory**: `dist`
- **Install Command**: `npm install`

✅ **Ничего менять не нужно!** Просто нажмите **"Deploy"**

### 4.4 Ожидание

- Процесс займет 1-3 минуты
- Вы увидите логи сборки в реальном времени
- При успешном деплое появится конфетти 🎉

---

## Шаг 5: Получение ссылки

После завершения деплоя вы увидите:

```
🎉 Your project has been deployed!

https://notos-ai-landing.vercel.app
```

**Это ваша ссылка на лендинг!** Скопируйте её.

---

## Шаг 6: Встраивание в Tilda

### Вариант 1: Полная страница (рекомендуется)

1. В Tilda создайте **новую пустую страницу**
2. Добавьте блок **T123 (HTML-код)**
3. Вставьте код:

```html
<!DOCTYPE html>
<html style="height: 100%; margin: 0; padding: 0;">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <style>
        body, html {
            height: 100%;
            margin: 0;
            padding: 0;
            overflow: hidden;
        }
        iframe {
            border: none;
            width: 100%;
            height: 100vh;
            display: block;
        }
    </style>
</head>
<body>
    <iframe src="https://ВАША-ССЫЛКА.vercel.app"></iframe>
</body>
</html>
```

4. Замените `ВАША-ССЫЛКА.vercel.app` на вашу ссылку
5. **Важно:** В настройках страницы Tilda отключите header и footer

### Вариант 2: Блок на странице

1. Добавьте блок **T123** в нужное место страницы
2. Вставьте код:

```html
<div style="width: 100%; height: 5000px; margin: 0; padding: 0;">
    <iframe 
        src="https://ВАША-ССЫЛКА.vercel.app" 
        width="100%" 
        height="5000px"
        frameborder="0"
        style="border: none; display: block;"
    ></iframe>
</div>
```

3. Высоту `5000px` можно настроить под ваш лендинг

---

## Шаг 7: Настройка собственного домена (опционально)

Если хотите использовать свой домен (например, `ai.notos.ru`):

1. В Vercel перейдите в **Settings** → **Domains**
2. Нажмите **"Add"**
3. Введите ваш домен или субдомен
4. Следуйте инструкциям по настройке DNS

---

## 🎯 Готово!

Теперь ваш лендинг:
- ✅ Живет на Vercel с быстрым хостингом
- ✅ Автоматически обновляется при изменениях в GitHub
- ✅ Имеет бесплатный SSL-сертификат
- ✅ Встроен в Tilda через iframe
- ✅ Полностью адаптивен под все устройства

---

## 🔄 Как обновлять лендинг

1. Внесите изменения в код
2. Загрузите обновленные файлы на GitHub (через веб-интерфейс или Git)
3. Vercel **автоматически** пересоберет и задеплоит новую версию
4. Изменения появятся на сайте через 1-2 минуты

Никаких дополнительных действий в Tilda делать не нужно!

---

## ❓ Возможные проблемы

### "Build failed" при деплое
- Проверьте, что все файлы загружены
- Особенно важны: `package.json`, `vite.config.ts`, `main.tsx`

### Пустая страница после деплоя
- Откройте консоль браузера (F12)
- Проверьте наличие ошибок JavaScript
- Убедитесь, что файл `main.tsx` правильно импортирует `App.tsx`

### iframe не отображается в Tilda
- Проверьте, что ссылка в `src` корректна
- Убедитесь, что блок T123 в режиме "HTML"

---

## 📞 Нужна помощь?

Если что-то не получилось - скопируйте текст ошибки и обратитесь за помощью!
