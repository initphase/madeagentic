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
(cd /tmp/wp-stage && zip -qr - madeagentic-ai-receptionist) > madeagentic-ai-receptionist-1.3.0.zip
```

## Test locally

On a fresh WordPress instance with WP-CLI and Plugin Check installed:

```sh
wp plugin install madeagentic-ai-receptionist-1.3.0.zip --activate
wp option update madeagentic_ai_receptionist_agent_id ag_<32 hex>
wp plugin check madeagentic-ai-receptionist
```

## Publish to WordPress.org SVN

Only run with explicit approval. SVN username is `initphase`; credentials live in 1Password `Business` vault item `evcm5ukbhr5sjv3ryo2cyqx6gi`.

```sh
rm -rf /tmp/wp-svn
svn co https://plugins.svn.wordpress.org/madeagentic-ai-receptionist /tmp/wp-svn
cp madeagentic-ai-receptionist.php readme.txt uninstall.php LICENSE /tmp/wp-svn/trunk/
mkdir -p /tmp/wp-svn/assets/blueprints
cp assets/blueprints/blueprint.json /tmp/wp-svn/assets/blueprints/blueprint.json
svn cp /tmp/wp-svn/trunk /tmp/wp-svn/tags/1.3.0
svn status /tmp/wp-svn
svn diff /tmp/wp-svn/trunk
svn ci /tmp/wp-svn --username initphase -m "Release 1.3.0: activation UX, notices, blueprint, and canon"
```

After committing `assets/blueprints/blueprint.json`, open the plugin's **Advanced** tab on WordPress.org and switch **Toggle Live Preview** to **Public**.
