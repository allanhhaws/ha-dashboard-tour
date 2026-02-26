# Quick Start Guide

## 1. Add the Card

Edit your dashboard and add:

```yaml
type: custom:dashboard-tour-card
button_text: "🎬 Start Tour"
steps:
  - element: 'hui-view'
    title: 'Welcome!'
    text: 'This is your dashboard tour.'
```

## 2. Find Element Selectors

Open browser DevTools (F12) and use the element picker to find selectors:

**Common patterns:**
- First grid card: `hui-grid-card:nth-of-type(1)`
- Second grid card: `hui-grid-card:nth-of-type(2)`
- Markdown card: `hui-markdown-card`
- Vertical stack: `hui-vertical-stack-card`

## 3. Build Your Tour

```yaml
type: custom:dashboard-tour-card
button_text: "📖 Guide"
steps:
  - element: 'hui-grid-card:nth-of-type(1)'
    title: '📺 Media Controls'
    text: 'Control your TV and audio here.'
  
  - element: 'hui-markdown-card'
    title: '📶 WiFi'
    text: 'Scan the QR code to connect.'
  
  - element: 'hui-vertical-stack-card'
    title: '💡 Lights'
    text: 'Toggle lights in each room.'
```

## 4. Test It

1. Save your dashboard
2. Click the tour button
3. Navigate through steps
4. Adjust selectors if elements don't highlight correctly

## Tips

- Start with broad selectors (`hui-view`) then get specific
- Use `:nth-of-type(n)` for multiple similar elements
- Keep text concise (2-3 sentences max)
- Test on mobile and desktop
- Add emojis for visual appeal 🎨

## Example for Airbnb

```yaml
type: custom:dashboard-tour-card
button_text: "📖 Guest Guide"
steps:
  - element: 'hui-view'
    title: '🏠 Welcome!'
    text: 'Quick tour of the smart home controls.'
  
  - element: 'hui-thermostat-card'
    title: '🌡️ Temperature'
    text: 'Set between 20-24°C for comfort.'
  
  - element: 'hui-markdown-card'
    title: '📶 WiFi'
    text: 'Scan QR code to connect instantly.'
  
  - element: 'hui-entities-card'
    title: '💡 Lights'
    text: 'Tap to control room lighting.'
  
  - element: 'hui-button-card'
    title: '🆘 Help'
    text: 'Contact us anytime via WhatsApp!'
```

Done! Your guests now have an interactive guide. 🎉
