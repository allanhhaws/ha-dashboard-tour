# Dashboard Tour Card

[![hacs_badge](https://img.shields.io/badge/HACS-Custom-orange.svg)](https://github.com/custom-components/hacs)

An interactive Intro.js-style tour card for Home Assistant dashboards. Perfect for Airbnb properties, guest houses, or helping family members learn your smart home!

![Dashboard Tour Demo](https://via.placeholder.com/800x400/667eea/ffffff?text=Dashboard+Tour+Card)

## Features

✨ **Intro.js-style overlay** - Dark overlay with spotlight effect  
🎯 **Element highlighting** - Points directly to dashboard components  
📱 **Responsive design** - Works on mobile and desktop  
🎨 **Beautiful UI** - Gradient button and smooth animations  
⌨️ **Easy navigation** - Previous/Next/Skip buttons  
🔢 **Progress indicator** - Shows current step  
🌐 **Customizable** - Define your own tour steps  

## Installation

### HACS (Recommended)

1. Open HACS in Home Assistant
2. Go to "Frontend"
3. Click the 3 dots in the top right
4. Select "Custom repositories"
5. Add this repository URL
6. Category: Lovelace
7. Click "Install"
8. Restart Home Assistant

### Manual Installation

1. Download `dashboard-tour-card.js`
2. Copy to `/config/www/dashboard-tour-card.js`
3. Add resource in Lovelace:
   - Settings → Dashboards → Resources
   - Add Resource: `/local/dashboard-tour-card.js`
   - Type: JavaScript Module

## Configuration

### Basic Usage

```yaml
type: custom:dashboard-tour-card
```

### Custom Tour Steps

```yaml
type: custom:dashboard-tour-card
button_text: "🎬 Como Usar"
steps:
  - element: 'hui-view'
    title: '🎬 Bem-vindo!'
    text: 'Vamos fazer um tour rápido pelo painel!'
  - element: 'hui-grid-card:nth-of-type(1)'
    title: '📺 Controle de Mídia'
    text: 'Aqui você controla TV, som e música.'
  - element: 'hui-markdown-card'
    title: '📶 WiFi'
    text: 'Escaneie o QR Code para conectar.'
  - element: 'hui-vertical-stack-card'
    title: '💡 Iluminação'
    text: 'Controle todas as luzes aqui.'
```

## Options

| Name | Type | Default | Description |
|------|------|---------|-------------|
| `button_text` | string | `Iniciar Tour Guiado` | Text shown on the tour button |
| `steps` | array | - | Array of tour steps (required) |

### Step Options

| Name | Type | Required | Description |
|------|------|----------|-------------|
| `element` | string | Yes | CSS selector for element to highlight |
| `title` | string | Yes | Step title |
| `text` | string | Yes | Step description |

## CSS Selectors Guide

Common Home Assistant elements:

- `hui-view` - The entire view
- `hui-grid-card` - Grid cards
- `hui-markdown-card` - Markdown cards
- `hui-vertical-stack-card` - Vertical stacks
- `hui-horizontal-stack-card` - Horizontal stacks
- `hui-entities-card` - Entities cards
- `hui-button-card` - Button cards
- `hui-media-control-card` - Media control cards

Use `:nth-of-type(n)` to target specific instances:

```yaml
element: 'hui-grid-card:nth-of-type(2)'  # Second grid card
```

## Example: Airbnb Dashboard Tour

```yaml
type: custom:dashboard-tour-card
button_text: "📖 Guest Guide"
steps:
  - element: 'hui-view'
    title: '🏠 Welcome to Our Home!'
    text: 'Let me show you how to control everything. Click Next to continue.'
  
  - element: 'hui-grid-card:nth-of-type(1)'
    title: '🌡️ Climate Control'
    text: 'Adjust the thermostat here. Recommended temperature: 22-24°C'
  
  - element: 'hui-markdown-card'
    title: '📶 WiFi Access'
    text: 'Scan this QR code with your phone to connect to WiFi automatically.'
  
  - element: 'hui-vertical-stack-card'
    title: '💡 Lighting'
    text: 'Tap any button to turn lights on/off in different rooms.'
  
  - element: 'hui-cover-card'
    title: '🪟 Smart Blinds'
    text: 'Control the blinds with these buttons. They can be automated too!'
  
  - element: 'hui-button-card'
    title: '🆘 Need Help?'
    text: 'Tap this button anytime to contact us via WhatsApp. Enjoy your stay!'
```

## Troubleshooting

**Tour button doesn't appear:**
- Check browser console for errors
- Verify the card is added to your dashboard
- Clear browser cache

**Elements not highlighting:**
- Use browser DevTools to find correct CSS selectors
- Make sure elements exist on the page
- Try more specific selectors

**Tooltip positioning issues:**
- The tooltip auto-adjusts to stay on screen
- For better control, target larger elements

## Support

Found a bug or have a feature request? [Open an issue](https://github.com/yourusername/ha-dashboard-tour/issues)

## License

MIT License - feel free to use in your projects!

---

Made with ❤️ for the Home Assistant community
