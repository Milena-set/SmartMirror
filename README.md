# SmartMirror

Proyecto de espejo inteligente basado en Raspberry Pi 3 y MagicMirror.

## Objetivo

Crear un Smart Mirror que muestre información útil en una pantalla detrás de un espejo de dos vías.

## Hardware

- Raspberry Pi 3
- microSD
- Monitor HDMI
- Espejo de dos vías (Two-Way Mirror)
- Fuente de alimentación para Raspberry Pi 3
- Fuente de alimentación para el monitor
- Cable HDMI
- Marco para el espejo
- Sistema de ventilación
- Organización de cables

## Software

- Raspberry Pi OS
- MagicMirror
- Node.js
- PM2
- systemd

## Módulos

- MMM-CalendarExt3
- MMM-Meteosat
- MMM-Planet3D
- MMM-PublicTransportHafas

## Funciones

- Calendario
- Días festivos
- Información meteorológica
- Imágenes meteorológicas de Meteosat
- Transporte público
- Noticias
- Mensajes personalizados

## Inicio automático

PM2 está configurado para iniciar MagicMirror automáticamente mediante systemd.

Flujo de inicio:

Raspberry Pi
→ systemd
→ PM2
→ MagicMirror

## Configuración

La configuración principal se encuentra en:

config/config.js

Los estilos personalizados se encuentran en:

config/custom.css

## Seguridad

No guardar en Git:

- API keys
- contraseñas
- tokens
- credenciales
- información privada

## Estado del proyecto

Versión estable preparada para su instalación en un Smart Mirror físico.
