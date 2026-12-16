# MadeAgentic AI Receptionist (WordPress plugin)

Official WordPress plugin for [MadeAgentic](https://madeagentic.com), the AI receptionist for your website and phone. Adds your MadeAgentic website chatbot to every page with one script line and an optional page exclusion list.

- WordPress.org directory: `https://wordpress.org/plugins/madeagentic-ai-receptionist/`
- 60-second demo: `https://madeagentic.com/watch`
- License: GPLv2 or later (`LICENSE`)
- Directory art and screenshots: `assets/`

## Build the plugin zip

The plugin has no build step. Package the PHP files, `readme.txt`, and `LICENSE`:

```sh
rm -rf /tmp/wp-stage && mkdir -p /tmp/wp-stage/madeagentic-ai-receptionist
cp madeagentic-ai-receptionist.php readme.txt uninstall.php LICENSE /tmp/wp-stage/madeagentic-ai-receptionist/
(cd /tmp/wp-stage && zip -qr - madeagentic-ai-receptionist) > madeagentic-ai-receptionist-1.1.0.zip
```

## Test locally

On a fresh WordPress instance with WP-CLI and Plugin Check installed:

```sh
wp plugin install madeagentic-ai-receptionist-1.1.0.zip --activate
wp option update madeagentic_ai_receptionist_agent_id ag_<32 hex>
wp plugin check madeagentic-ai-receptionist
```
