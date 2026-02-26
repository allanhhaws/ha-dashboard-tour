# Installation Instructions

## Method 1: HACS (Recommended)

1. Open HACS in your Home Assistant
2. Click on "Frontend"
3. Click the 3 dots menu (⋮) in the top right
4. Select "Custom repositories"
5. Add the repository URL
6. Select category: "Lovelace"
7. Click "Add"
8. Find "Dashboard Tour Card" in the list
9. Click "Install"
10. Restart Home Assistant

## Method 2: Manual Installation

1. Download `dashboard-tour-card.js` from this repository
2. Copy it to your Home Assistant config directory:
   ```
   /config/www/dashboard-tour-card.js
   ```
3. Add the resource to Lovelace:
   - Go to Settings → Dashboards
   - Click the ⋮ menu in the top right
   - Select "Resources"
   - Click "+ Add Resource"
   - URL: `/local/dashboard-tour-card.js`
   - Resource type: **JavaScript Module**
   - Click "Create"
4. Refresh your browser (Ctrl+F5 or Cmd+Shift+R)

## Method 3: Direct Copy to Home Assistant

If you have SSH or file access to your Home Assistant:

```bash
cd /config/www
wget https://raw.githubusercontent.com/yourusername/ha-dashboard-tour/main/dashboard-tour-card.js
```

Then add as a resource (see Method 2, step 3).

## Verify Installation

1. Edit any dashboard
2. Add a new card
3. Search for "Dashboard Tour Card"
4. If it appears, installation was successful!

## Troubleshooting

**Card doesn't appear in card picker:**
- Clear browser cache (Ctrl+Shift+Delete)
- Hard refresh (Ctrl+F5 or Cmd+Shift+R)
- Check browser console for errors (F12)
- Verify file exists at `/config/www/dashboard-tour-card.js`
- Verify resource is added correctly

**Console errors:**
- Make sure resource type is "JavaScript Module" not "JavaScript"
- Check file path is correct
- Restart Home Assistant

Need help? [Open an issue](https://github.com/yourusername/ha-dashboard-tour/issues)
