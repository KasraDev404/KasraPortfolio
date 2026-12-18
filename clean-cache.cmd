@echo off
echo Cleaning Next.js and Tailwind build caches...
if exist .next rmdir /s /q .next
if exist node_modules\.cache rmdir /s /q node_modules\.cache
if exist node_modules\.tailwindcss rmdir /s /q node_modules\.tailwindcss
if exist .turbo rmdir /s /q .turbo
echo Done. Run npm run dev now.
