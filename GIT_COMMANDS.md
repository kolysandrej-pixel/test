# 💻 Git команды для деплоя (опционально)

Этот файл для тех, у кого установлен Git. Если вы используете веб-интерфейс GitHub, этот файл можно пропустить.

---

## 🔧 Установка Git

### Windows:
```
Скачайте с: https://git-scm.com/download/win
```

### Mac:
```bash
# Через Homebrew
brew install git

# Или скачайте с: https://git-scm.com/download/mac
```

### Linux:
```bash
# Ubuntu/Debian
sudo apt-get install git

# Fedora
sudo dnf install git
```

---

## ⚙️ Первоначальная настройка

После установки Git выполните один раз:

```bash
# Установите ваше имя
git config --global user.name "Ваше Имя"

# Установите email (тот же, что на GitHub)
git config --global user.email "your.email@example.com"

# Проверьте настройки
git config --list
```

---

## 🚀 Пошаговые команды для деплоя

### Шаг 1: Перейдите в папку проекта

```bash
# Откройте терминал (Git Bash на Windows)
# Перейдите в папку с проектом
cd /путь/к/notos-ai-landing

# Например:
# Windows: cd C:\Users\YourName\Projects\notos-ai-landing
# Mac/Linux: cd ~/Projects/notos-ai-landing
```

### Шаг 2: Инициализируйте Git

```bash
# Инициализировать репозиторий
git init

# Проверить статус
git status
```

Вы должны увидеть список всех файлов проекта красным цветом.

### Шаг 3: Добавьте файлы

```bash
# Добавить ВСЕ файлы в staging
git add .

# Или добавить конкретные файлы
git add package.json vite.config.ts index.html

# Проверить что добавлено
git status
```

Теперь файлы должны быть зеленого цвета.

### Шаг 4: Создайте коммит

```bash
# Создать коммит с сообщением
git commit -m "Initial commit: Notos AI landing page"

# Проверить историю коммитов
git log --oneline
```

### Шаг 5: Подключите GitHub репозиторий

Сначала создайте репозиторий на GitHub (через веб-интерфейс), затем:

```bash
# Добавьте remote (замените YOUR_USERNAME и REPO_NAME!)
git remote add origin https://github.com/YOUR_USERNAME/notos-ai-landing.git

# Проверьте remote
git remote -v
```

Должны увидеть:
```
origin  https://github.com/YOUR_USERNAME/notos-ai-landing.git (fetch)
origin  https://github.com/YOUR_USERNAME/notos-ai-landing.git (push)
```

### Шаг 6: Отправьте код на GitHub

```bash
# Переименуйте ветку в main (если нужно)
git branch -M main

# Отправьте код
git push -u origin main
```

При первом push вас попросят авторизоваться в GitHub.

---

## 🔄 Обновление лендинга (после изменений)

Когда вы внесли изменения в код:

```bash
# 1. Проверьте что изменилось
git status

# 2. Добавьте изменения
git add .

# 3. Создайте коммит
git commit -m "Update: описание изменений"

# 4. Отправьте на GitHub
git push
```

**Vercel автоматически пересоберет проект!** 🎉

---

## 📋 Полезные команды

### Проверка статуса:
```bash
# Посмотреть что изменилось
git status

# Посмотреть детали изменений
git diff

# Посмотреть историю коммитов
git log
git log --oneline
git log --graph --oneline --all
```

### Отмена изменений:
```bash
# Отменить изменения в файле (до git add)
git checkout -- filename.tsx

# Убрать файл из staging (после git add)
git reset HEAD filename.tsx

# Отменить последний коммит (сохранив изменения)
git reset --soft HEAD~1

# Полностью откатить к предыдущему коммиту
git reset --hard HEAD~1
```

### Работа с ветками:
```bash
# Посмотреть все ветки
git branch

# Создать новую ветку
git branch feature-new-section

# Переключиться на ветку
git checkout feature-new-section

# Или создать и переключиться одной командой
git checkout -b feature-new-section

# Вернуться на main
git checkout main

# Слить ветку в main
git merge feature-new-section
```

### Синхронизация:
```bash
# Получить изменения с GitHub (не применяя)
git fetch

# Получить и применить изменения
git pull

# Отправить изменения на GitHub
git push

# Отправить новую ветку
git push -u origin branch-name
```

---

## 🆘 Решение проблем

### Проблема: "fatal: not a git repository"

```bash
# Вы не в папке проекта
# Проверьте текущую директорию
pwd  # Mac/Linux
cd   # Windows

# Перейдите в правильную папку
cd /путь/к/notos-ai-landing
```

### Проблема: "Permission denied (publickey)"

```bash
# Нужно настроить SSH ключи
# Или используйте HTTPS вместо SSH

# Смените URL на HTTPS:
git remote set-url origin https://github.com/YOUR_USERNAME/notos-ai-landing.git
```

### Проблема: "Updates were rejected"

```bash
# Сначала получите изменения с GitHub
git pull origin main --rebase

# Затем отправьте свои
git push
```

### Проблема: Merge conflicts

```bash
# 1. Откройте файл с конфликтом в редакторе
# 2. Найдите секции:
#    <<<<<<< HEAD
#    ваш код
#    =======
#    чужой код
#    >>>>>>> branch-name

# 3. Оставьте нужный код, удалите маркеры
# 4. Сохраните файл
# 5. Добавьте в staging:
git add filename.tsx

# 6. Завершите merge:
git commit -m "Resolved merge conflict"
```

---

## 🎓 Типичный рабочий процесс

```bash
# Утром: Получить последние изменения
git pull

# Работа: Вносим изменения в код
# ...редактирование файлов...

# Проверяем что изменилось
git status
git diff

# Добавляем изменения
git add .

# Коммитим
git commit -m "Add new feature: pricing calculator"

# Отправляем на GitHub
git push

# Vercel автоматически деплоит! ✅
```

---

## 📚 Полезные алиасы

Добавьте в `~/.gitconfig` для ускорения работы:

```bash
[alias]
    st = status
    co = checkout
    br = branch
    ci = commit
    unstage = reset HEAD --
    last = log -1 HEAD
    visual = log --graph --oneline --all
    amend = commit --amend --no-edit
```

Теперь можно использовать:
```bash
git st       # вместо git status
git co main  # вместо git checkout main
git visual   # красивая визуализация истории
```

---

## 🔗 Полезные ссылки

- **Git Docs:** https://git-scm.com/doc
- **GitHub Guides:** https://guides.github.com
- **Interactive Tutorial:** https://learngitbranching.js.org
- **Git Cheat Sheet:** https://education.github.com/git-cheat-sheet-education.pdf

---

## 💡 Советы

1. **Коммитьте часто** - лучше 10 маленьких коммитов, чем 1 большой
2. **Пишите понятные сообщения** - "Update" плохо, "Fix pricing bug" хорошо
3. **Не коммитьте node_modules** - уже в .gitignore
4. **Используйте ветки** для экспериментов
5. **Делайте pull** перед началом работы

---

## ✅ Минимум для деплоя

Если не хотите изучать все команды, минимум такой:

```bash
# Один раз:
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/YOUR_USERNAME/REPO.git
git push -u origin main

# При обновлениях:
git add .
git commit -m "Update"
git push
```

Этого достаточно для работы с Vercel!

---

*💡 Помните: веб-интерфейс GitHub тоже отлично работает. Git через командную строку - это опция, а не требование!*
