#!/bin/bash
cd "$(dirname "$0")"
echo "Abre en tu navegador: http://localhost:8080   (cierra esta ventana para parar)"
(sleep 1; open http://localhost:8080 2>/dev/null || xdg-open http://localhost:8080 2>/dev/null) &
python3 -m http.server 8080
