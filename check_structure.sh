#!/bin/bash
echo "=== Verificando estructura de STUDYFETCH ==="

# Check main directories
directories=(
    "frontend/src/app/auth/login"
    "frontend/src/app/auth/register" 
    "frontend/src/app/dashboard/chat"
    "frontend/src/app/dashboard/history"
    "backend/app/api/routes"
    "backend/app/services"
    "database/sqlite"
    "data/scripts"
    )

    for dir in "${directories[@]}"; do
    if [ -d "$dir" ]; then
        echo "✓ $dir"
    else
        echo "✗ $dir - FALTANTE"
    fi
    done

    # Check key files
    files=(
    "frontend/package.json"
    "backend/requirements.txt"
    "database/sqlite/init.sql"
    "database/weaviate/docker-compose.yml"
    ".gitignore"
    )

    for file in "${files[@]}"; do
    if [ -f "$file" ]; then
        echo "✓ $file"
    else
        echo "✗ $file - FALTANTE"
    fi
done

echo "=== Verificación completada ==="