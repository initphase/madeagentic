<?php
/**
 * Plugin Name: MadeAgentic: AI Receptionist, Chatbot & Appointment Booking
 * Description: AI receptionist and website chatbot for 24/7 answers, qualification, and booking (Google Calendar, Outlook, MS Bookings, Cal.com, Calendly).
 * Version: 1.3.0
 * Requires at least: 6.0
 * Requires PHP: 7.4
 * Author: MadeAgentic
 * Author URI: https://madeagentic.com
 * License: GPLv2 or later
 * License URI: https://www.gnu.org/licenses/gpl-2.0.html
 * Text Domain: madeagentic-ai-receptionist
 *
 * @package MadeAgentic_AI_Receptionist
 */

defined( 'ABSPATH' ) || exit;

define( 'MADEAGENTIC_AI_RECEPTIONIST_VERSION', '1.3.0' );
define( 'MADEAGENTIC_AI_RECEPTIONIST_AGENT_ID_OPTION', 'madeagentic_ai_receptionist_agent_id' );
define( 'MADEAGENTIC_AI_RECEPTIONIST_EXCLUDED_OPTION', 'madeagentic_ai_receptionist_excluded_pages' );
define( 'MADEAGENTIC_AI_RECEPTIONIST_CONNECTED_AT_OPTION', 'madeagentic_ai_receptionist_connected_at' );
define( 'MADEAGENTIC_AI_RECEPTIONIST_REVIEW_DISMISSED_OPTION', 'madeagentic_ai_receptionist_review_dismissed' );
define( 'MADEAGENTIC_AI_RECEPTIONIST_SETUP_DISMISSED_OPTION', 'madeagentic_ai_receptionist_setup_dismissed' );
define( 'MADEAGENTIC_AI_RECEPTIONIST_PREVIEW_URL_OPTION', 'madeagentic_ai_receptionist_preview_url' );
define( 'MADEAGENTIC_AI_RECEPTIONIST_CLAIM_URL_OPTION', 'madeagentic_ai_receptionist_claim_url' );
define( 'MADEAGENTIC_AI_RECEPTIONIST_VIA_OPTION', 'madeagentic_ai_receptionist_via' );
define( 'MADEAGENTIC_AI_RECEPTIONIST_ACTIVATION_TRANSIENT', 'madeagentic_activation_redirect' );
define( 'MADEAGENTIC_AI_RECEPTIONIST_WIDGET_HANDLE', 'madeagentic-ai-receptionist' );

/**
 * Set a short redirect transient on single-plugin activation.
 * Never calls external APIs during activation (WP.org Guideline 7/10).
 *
 * @param bool $network_wide Whether activated network-wide.
 */
function madeagentic_ai_receptionist_on_activate( $network_wide = false ) {
	if (
		$network_wide
		|| is_network_admin()
		|| isset( $_GET['activate-multi'] )
		|| ( defined( 'WP_CLI' ) && WP_CLI )
		|| wp_doing_ajax()
		|| wp_doing_cron()
	) {
		return;
	}
	set_transient( MADEAGENTIC_AI_RECEPTIONIST_ACTIVATION_TRANSIENT, 1, 60 );
}
register_activation_hook( __FILE__, 'madeagentic_ai_receptionist_on_activate' );

/**
 * Redirect single-plugin activations straight to the settings screen.
 */
function madeagentic_ai_receptionist_maybe_activation_redirect() {
	if ( ! get_transient( MADEAGENTIC_AI_RECEPTIONIST_ACTIVATION_TRANSIENT ) ) {
		return;
	}
	delete_transient( MADEAGENTIC_AI_RECEPTIONIST_ACTIVATION_TRANSIENT );

	if (
		is_network_admin()
		|| isset( $_GET['activate-multi'] )
		|| wp_doing_ajax()
		|| wp_doing_cron()
		|| ( defined( 'WP_CLI' ) && WP_CLI )
		|| ! current_user_can( 'manage_options' )
	) {
		return;
	}
	if ( isset( $_GET['page'] ) && 'madeagentic-ai-receptionist' === $_GET['page'] ) {
		return;
	}

	wp_safe_redirect( admin_url( 'options-general.php?page=madeagentic-ai-receptionist' ) );
	exit;
}
add_action( 'admin_init', 'madeagentic_ai_receptionist_maybe_activation_redirect', 5 );

/**
 * Affiliate or partner slugs match [a-z0-9][a-z0-9_-]{0,63}.
 *
 * @param string $via Candidate slug.
 * @return bool
 */
function madeagentic_ai_receptionist_is_valid_via( $via ) {
	return (bool) preg_match( '/^[a-z0-9][a-z0-9_-]{0,63}$/', (string) $via );
}

/**
 * Configured optional affiliate or partner slug, or an empty string.
 *
 * @return string
 */
function madeagentic_ai_receptionist_via() {
	$via = (string) get_option( MADEAGENTIC_AI_RECEPTIONIST_VIA_OPTION, '' );
	if ( '' === $via && defined( 'MADEAGENTIC_AI_RECEPTIONIST_VIA' ) ) {
		$via = (string) MADEAGENTIC_AI_RECEPTIONIST_VIA;
	}
	$via = trim( strtolower( (string) apply_filters( 'madeagentic_ai_receptionist_via', $via ) ) );
	return madeagentic_ai_receptionist_is_valid_via( $via ) ? $via : '';
}

/**
 * Agent public ids look like ag_ followed by 32 hex characters.
 *
 * @param string $agent_id Candidate agent id.
 * @return bool
 */
function madeagentic_ai_receptionist_is_valid_agent_id( $agent_id ) {
	return (bool) preg_match( '/^ag_[0-9a-f]{32}$/', (string) $agent_id );
}

/**
 * Registered agent id, or an empty string.
 *
 * @return string
 */
function madeagentic_ai_receptionist_agent_id() {
	$agent_id = (string) get_option( MADEAGENTIC_AI_RECEPTIONIST_AGENT_ID_OPTION, '' );
	return madeagentic_ai_receptionist_is_valid_agent_id( $agent_id ) ? $agent_id : '';
}

/**
 * Page ids where the widget must stay hidden.
 *
 * @return int[]
 */
function madeagentic_ai_receptionist_excluded_pages() {
	$pages = get_option( MADEAGENTIC_AI_RECEPTIONIST_EXCLUDED_OPTION, array() );
	return is_array( $pages ) ? array_map( 'absint', $pages ) : array();
}

/**
 * Record the first time a valid agent ID is connected.
 */
function madeagentic_ai_receptionist_record_connected_at() {
	if ( ! (int) get_option( MADEAGENTIC_AI_RECEPTIONIST_CONNECTED_AT_OPTION, 0 ) ) {
		update_option( MADEAGENTIC_AI_RECEPTIONIST_CONNECTED_AT_OPTION, time(), false );
	}
}

/**
 * Keep the previous value when the new one is not a valid agent id, and say why.
 *
 * @param mixed $value Submitted value.
 * @return string
 */
function madeagentic_ai_receptionist_sanitize_agent_id( $value ) {
	$value    = trim( (string) $value );
	$previous = (string) get_option( MADEAGENTIC_AI_RECEPTIONIST_AGENT_ID_OPTION, '' );

	if ( '' === $value ) {
		return '';
	}
	if ( madeagentic_ai_receptionist_is_valid_agent_id( $value ) ) {
		madeagentic_ai_receptionist_record_connected_at();
		return $value;
	}

	add_settings_error(
		MADEAGENTIC_AI_RECEPTIONIST_AGENT_ID_OPTION,
		'madeagentic_ai_receptionist_invalid_agent_id',
		__( 'That is not an agent ID. Paste the full ID that starts with ag_.', 'madeagentic-ai-receptionist' )
	);
	return $previous;
}

/**
 * Store only real page ids.
 *
 * @param mixed $value Submitted value.
 * @return int[]
 */
function madeagentic_ai_receptionist_sanitize_excluded_pages( $value ) {
	$pages = array_filter( array_map( 'absint', (array) $value ) );
	return array_values( array_unique( $pages ) );
}

/**
 * Validate the optional affiliate or partner slug.
 *
 * @param mixed $value Submitted value.
 * @return string
 */
function madeagentic_ai_receptionist_sanitize_via( $value ) {
	$value    = trim( strtolower( (string) $value ) );
	$previous = (string) get_option( MADEAGENTIC_AI_RECEPTIONIST_VIA_OPTION, '' );

	if ( '' === $value ) {
		return '';
	}
	if ( madeagentic_ai_receptionist_is_valid_via( $value ) ) {
		return $value;
	}

	add_settings_error(
		MADEAGENTIC_AI_RECEPTIONIST_VIA_OPTION,
		'madeagentic_ai_receptionist_invalid_via',
		__( 'Affiliate slug may contain only lowercase letters, numbers, hyphens, and underscores (up to 64 characters).', 'madeagentic-ai-receptionist' )
	);
	return $previous;
}

/**
 * Settings, saved through the WordPress settings API.
 */
function madeagentic_ai_receptionist_register_settings() {
	register_setting(
		'madeagentic_ai_receptionist',
		MADEAGENTIC_AI_RECEPTIONIST_AGENT_ID_OPTION,
		array(
			'type'              => 'string',
			'default'           => '',
			'sanitize_callback' => 'madeagentic_ai_receptionist_sanitize_agent_id',
		)
	);
	register_setting(
		'madeagentic_ai_receptionist',
		MADEAGENTIC_AI_RECEPTIONIST_EXCLUDED_OPTION,
		array(
			'type'              => 'array',
			'default'           => array(),
			'sanitize_callback' => 'madeagentic_ai_receptionist_sanitize_excluded_pages',
		)
	);
	register_setting(
		'madeagentic_ai_receptionist',
		MADEAGENTIC_AI_RECEPTIONIST_VIA_OPTION,
		array(
			'type'              => 'string',
			'default'           => '',
			'sanitize_callback' => 'madeagentic_ai_receptionist_sanitize_via',
		)
	);
}
add_action( 'admin_init', 'madeagentic_ai_receptionist_register_settings' );

/**
 * Whether to show the 14-day feedback notice on the plugin settings page.
 *
 * @return bool
 */
function madeagentic_ai_receptionist_should_show_review_notice() {
	if ( '' === madeagentic_ai_receptionist_agent_id() ) {
		return false;
	}
	if ( get_option( MADEAGENTIC_AI_RECEPTIONIST_REVIEW_DISMISSED_OPTION, false ) ) {
		return false;
	}

	$connected_at = (int) get_option( MADEAGENTIC_AI_RECEPTIONIST_CONNECTED_AT_OPTION, 0 );
	if ( $connected_at <= 0 ) {
		return false;
	}

	$day_in_seconds = defined( 'DAY_IN_SECONDS' ) ? DAY_IN_SECONDS : 86400;
	return ( time() - $connected_at ) >= ( 14 * $day_in_seconds );
}

/**
 * Permanently dismiss the setup reminder banner.
 */
function madeagentic_ai_receptionist_dismiss_setup() {
	if ( ! current_user_can( 'manage_options' ) ) {
		wp_die( '', '', array( 'response' => 403 ) );
	}
	check_admin_referer( 'madeagentic_ai_receptionist_dismiss_setup' );
	update_option( MADEAGENTIC_AI_RECEPTIONIST_SETUP_DISMISSED_OPTION, 1, false );
	$redirect = wp_get_referer() ? wp_get_referer() : admin_url( 'plugins.php' );
	wp_safe_redirect( $redirect );
	exit;
}
add_action( 'admin_post_madeagentic_ai_receptionist_dismiss_setup', 'madeagentic_ai_receptionist_dismiss_setup' );

/**
 * Permanently dismiss the 14-day review notice.
 */
function madeagentic_ai_receptionist_dismiss_review() {
	if ( ! current_user_can( 'manage_options' ) ) {
		wp_die( '', '', array( 'response' => 403 ) );
	}
	check_admin_referer( 'madeagentic_ai_receptionist_dismiss_review' );
	update_option( MADEAGENTIC_AI_RECEPTIONIST_REVIEW_DISMISSED_OPTION, 1, false );
	$redirect = wp_get_referer() ? wp_get_referer() : admin_url( 'options-general.php?page=madeagentic-ai-receptionist' );
	wp_safe_redirect( $redirect );
	exit;
}
add_action( 'admin_post_madeagentic_ai_receptionist_dismiss_review', 'madeagentic_ai_receptionist_dismiss_review' );

/**
 * Dismissible setup banner (when disconnected) and 14-day honest review notice (when connected).
 */
function madeagentic_ai_receptionist_admin_notices() {
	if ( ! current_user_can( 'manage_options' ) ) {
		return;
	}

	$screen    = function_exists( 'get_current_screen' ) ? get_current_screen() : null;
	$screen_id = $screen ? (string) $screen->id : '';

	if (
		'' === madeagentic_ai_receptionist_agent_id()
		&& in_array( $screen_id, array( 'dashboard', 'plugins' ), true )
		&& ! get_option( MADEAGENTIC_AI_RECEPTIONIST_SETUP_DISMISSED_OPTION, false )
	) {
		$settings_url = admin_url( 'options-general.php?page=madeagentic-ai-receptionist' );
		?>
		<div class="notice notice-info" style="display: flex; align-items: center; justify-content: space-between; gap: 12px; flex-wrap: wrap; padding: 10px 12px;">
			<p style="margin: 0;">
				<a href="<?php echo esc_url( $settings_url ); ?>">
					<?php esc_html_e( 'Finish setting up MadeAgentic AI Receptionist: generate a 1-click preview from your WordPress pages ->', 'madeagentic-ai-receptionist' ); ?>
				</a>
			</p>
			<form method="post" action="<?php echo esc_url( admin_url( 'admin-post.php' ) ); ?>" style="margin: 0;">
				<input type="hidden" name="action" value="madeagentic_ai_receptionist_dismiss_setup" />
				<?php wp_nonce_field( 'madeagentic_ai_receptionist_dismiss_setup' ); ?>
				<button type="submit" class="button-link"><?php esc_html_e( 'Dismiss', 'madeagentic-ai-receptionist' ); ?></button>
			</form>
		</div>
		<?php
		return;
	}

	if (
		madeagentic_ai_receptionist_should_show_review_notice()
		&& in_array( $screen_id, array( 'dashboard', 'plugins', 'settings_page_madeagentic-ai-receptionist' ), true )
	) {
		?>
		<div class="notice notice-info" style="padding: 12px 14px;">
			<p style="margin: 0 0 8px;">
				<?php esc_html_e( 'MadeAgentic has been connected for 2 weeks. Running smoothly? Leave an honest review on WordPress.org, or open a support thread if anything feels rough.', 'madeagentic-ai-receptionist' ); ?>
			</p>
			<div style="display: flex; align-items: center; gap: 12px; flex-wrap: wrap;">
				<a class="button button-secondary" href="<?php echo esc_url( 'https://wordpress.org/support/plugin/madeagentic-ai-receptionist/reviews/#new-post' ); ?>" target="_blank" rel="noopener noreferrer">
					<?php esc_html_e( 'Leave a review', 'madeagentic-ai-receptionist' ); ?>
				</a>
				<a href="<?php echo esc_url( 'https://wordpress.org/support/plugin/madeagentic-ai-receptionist/' ); ?>" target="_blank" rel="noopener noreferrer">
					<?php esc_html_e( 'Open support', 'madeagentic-ai-receptionist' ); ?>
				</a>
				<form method="post" action="<?php echo esc_url( admin_url( 'admin-post.php' ) ); ?>" style="display: inline; margin: 0;">
					<input type="hidden" name="action" value="madeagentic_ai_receptionist_dismiss_review" />
					<?php wp_nonce_field( 'madeagentic_ai_receptionist_dismiss_review' ); ?>
					<button type="submit" class="button-link"><?php esc_html_e( 'Dismiss', 'madeagentic-ai-receptionist' ); ?></button>
				</form>
			</div>
		</div>
		<?php
	}
}
add_action( 'admin_notices', 'madeagentic_ai_receptionist_admin_notices' );

/**
 * Validate that a returned preview or claim URL belongs to https://madeagentic.com/.
 *
 * @param mixed $url Candidate URL.
 * @return string
 */
function madeagentic_ai_receptionist_safe_madeagentic_url( $url ) {
	if ( ! is_string( $url ) ) {
		return '';
	}
	$url = trim( $url );
	if ( 0 !== strpos( $url, 'https://madeagentic.com/' ) ) {
		return '';
	}
	return esc_url_raw( $url, array( 'https' ) );
}

/**
 * Per-user transient key for settings page notices.
 *
 * @return string
 */
function madeagentic_ai_receptionist_notice_key() {
	return 'madeagentic_ai_receptionist_notice_' . (int) get_current_user_id();
}

/**
 * Check whether a hostname is a public live website host suitable for remote preview crawling.
 *
 * @param string $host Candidate hostname.
 * @return bool
 */
function madeagentic_ai_receptionist_is_public_site_host( $host ) {
	$clean = strtolower( trim( (string) $host ) );
	$clean = rtrim( $clean, '.' );
	if ( '' === $clean ) {
		return false;
	}
	if ( in_array( $clean, array( 'playground.wordpress.net', 'localhost', 'example.com', 'example.org', 'example.net' ), true ) ) {
		return false;
	}
	if ( preg_match( '/\.(?:local|test|invalid|example)$/', $clean ) ) {
		return false;
	}
	if ( false !== filter_var( trim( $clean, '[]' ), FILTER_VALIDATE_IP ) ) {
		return false;
	}
	return true;
}

/**
 * Check whether an email address uses a routable domain before sending it to the preview API.
 *
 * @param string $email Candidate email address.
 * @return bool
 */
function madeagentic_ai_receptionist_is_routable_email( $email ) {
	$clean = strtolower( trim( (string) $email ) );
	if ( '' === $clean || ! is_email( $clean ) ) {
		return false;
	}
	$at_pos = strrpos( $clean, '@' );
	if ( false === $at_pos ) {
		return false;
	}
	$domain = rtrim( substr( $clean, $at_pos + 1 ), '.' );
	if ( in_array( $domain, array( 'localhost', 'example.com', 'example.org', 'example.net' ), true ) ) {
		return false;
	}
	if ( preg_match( '/\.(?:local|test|invalid|example)$/', $domain ) ) {
		return false;
	}
	return true;
}

/**
 * One-click zero-login preview builder via POST https://madeagentic.com/api/previews.
 */
function madeagentic_ai_receptionist_create_preview() {
	if ( ! current_user_can( 'manage_options' ) ) {
		wp_die( '', '', array( 'response' => 403 ) );
	}
	check_admin_referer( 'madeagentic_ai_receptionist_create_preview' );

	$settings_url = admin_url( 'options-general.php?page=madeagentic-ai-receptionist' );
	$site_url     = home_url( '/' );
	$site_host    = (string) wp_parse_url( $site_url, PHP_URL_HOST );

	if ( ! madeagentic_ai_receptionist_is_public_site_host( $site_host ) ) {
		set_transient(
			madeagentic_ai_receptionist_notice_key(),
			array(
				'type'    => 'error',
				'message' => __( 'One-click preview requires a live public domain. This site appears to run on a local or Playground host. Build your agent at https://madeagentic.com/generate?ref=wp and paste the Agent ID below.', 'madeagentic-ai-receptionist' ),
			),
			120
		);
		wp_safe_redirect( $settings_url );
		exit;
	}

	$payload = array(
		'websiteUrl' => $site_url,
		'ref'        => 'wp',
	);
	$admin_email = trim( (string) get_option( 'admin_email', '' ) );
	if ( madeagentic_ai_receptionist_is_routable_email( $admin_email ) ) {
		$payload['email'] = $admin_email;
	}
	$via = madeagentic_ai_receptionist_via();
	if ( '' !== $via ) {
		$payload['via'] = $via;
	}

	$response = wp_remote_post(
		'https://madeagentic.com/api/previews',
		array(
			'timeout' => 45,
			'headers' => array(
				'Content-Type' => 'application/json',
				'Accept'       => 'application/json',
			),
			'body'    => wp_json_encode( $payload ),
		)
	);

	if ( is_wp_error( $response ) ) {
		set_transient(
			madeagentic_ai_receptionist_notice_key(),
			array(
				'type'    => 'error',
				'message' => __( 'Could not reach MadeAgentic right now. Try again or use the builder link below.', 'madeagentic-ai-receptionist' ),
			),
			120
		);
		wp_safe_redirect( $settings_url );
		exit;
	}

	$code = (int) wp_remote_retrieve_response_code( $response );
	$data = json_decode( (string) wp_remote_retrieve_body( $response ), true );
	$public_id = is_array( $data ) && isset( $data['public_id'] ) ? trim( (string) $data['public_id'] ) : '';

	if ( 201 === $code && madeagentic_ai_receptionist_is_valid_agent_id( $public_id ) ) {
		update_option( MADEAGENTIC_AI_RECEPTIONIST_AGENT_ID_OPTION, $public_id, false );
		madeagentic_ai_receptionist_record_connected_at();

		$preview_url = madeagentic_ai_receptionist_safe_madeagentic_url( isset( $data['preview_url'] ) ? $data['preview_url'] : '' );
		$claim_url   = madeagentic_ai_receptionist_safe_madeagentic_url( isset( $data['claim_url'] ) ? $data['claim_url'] : '' );

		if ( '' !== $preview_url ) {
			update_option( MADEAGENTIC_AI_RECEPTIONIST_PREVIEW_URL_OPTION, $preview_url, false );
		} else {
			delete_option( MADEAGENTIC_AI_RECEPTIONIST_PREVIEW_URL_OPTION );
		}
		if ( '' !== $claim_url ) {
			update_option( MADEAGENTIC_AI_RECEPTIONIST_CLAIM_URL_OPTION, $claim_url, false );
		} else {
			delete_option( MADEAGENTIC_AI_RECEPTIONIST_CLAIM_URL_OPTION );
		}

		set_transient(
			madeagentic_ai_receptionist_notice_key(),
			array(
				'type'    => 'success',
				'message' => __( 'Live preview chatbot created and enabled on this site. Check your WordPress admin email or use the claim link below to keep it on a 30-day free trial.', 'madeagentic-ai-receptionist' ),
			),
			120
		);
	} else {
		$error_msg = is_array( $data ) && ! empty( $data['error'] )
			? sanitize_text_field( (string) $data['error'] )
			: __( 'Could not create a live preview automatically. Use the builder link below.', 'madeagentic-ai-receptionist' );
		set_transient(
			madeagentic_ai_receptionist_notice_key(),
			array(
				'type'    => 'error',
				'message' => $error_msg,
			),
			120
		);
	}

	wp_safe_redirect( $settings_url );
	exit;
}
add_action( 'admin_post_madeagentic_ai_receptionist_create_preview', 'madeagentic_ai_receptionist_create_preview' );

/**
 * Hide the private preview/claim links once the site owner has claimed their agent.
 */
function madeagentic_ai_receptionist_dismiss_claim() {
	if ( ! current_user_can( 'manage_options' ) ) {
		wp_die( '', '', array( 'response' => 403 ) );
	}
	check_admin_referer( 'madeagentic_ai_receptionist_dismiss_claim' );
	delete_option( MADEAGENTIC_AI_RECEPTIONIST_CLAIM_URL_OPTION );
	delete_option( MADEAGENTIC_AI_RECEPTIONIST_PREVIEW_URL_OPTION );
	wp_safe_redirect( admin_url( 'options-general.php?page=madeagentic-ai-receptionist' ) );
	exit;
}
add_action( 'admin_post_madeagentic_ai_receptionist_dismiss_claim', 'madeagentic_ai_receptionist_dismiss_claim' );

/**
 * Settings page under Settings.
 */
function madeagentic_ai_receptionist_admin_menu() {
	add_options_page(
		__( 'AI Receptionist', 'madeagentic-ai-receptionist' ),
		__( 'AI Receptionist', 'madeagentic-ai-receptionist' ),
		'manage_options',
		'madeagentic-ai-receptionist',
		'madeagentic_ai_receptionist_settings_page'
	);
}
add_action( 'admin_menu', 'madeagentic_ai_receptionist_admin_menu' );

/**
 * Link to the settings page from the plugins list.
 *
 * @param string[] $links Existing action links.
 * @return string[]
 */
function madeagentic_ai_receptionist_action_links( $links ) {
	$links[] = '<a href="' . esc_url( admin_url( 'options-general.php?page=madeagentic-ai-receptionist' ) ) . '">' . esc_html__( 'Settings', 'madeagentic-ai-receptionist' ) . '</a>';
	return $links;
}
add_filter( 'plugin_action_links_' . plugin_basename( __FILE__ ), 'madeagentic_ai_receptionist_action_links' );

/**
 * Settings page: two ways to connect an agent, then the pages to exclude.
 */
function madeagentic_ai_receptionist_settings_page() {
	if ( ! current_user_can( 'manage_options' ) ) {
		return;
	}

	$agent_id    = (string) get_option( MADEAGENTIC_AI_RECEPTIONIST_AGENT_ID_OPTION, '' );
	$via         = madeagentic_ai_receptionist_via();
	$site_url    = home_url( '/' );
	$build_args  = array(
		'ref'    => 'wp',
		'domain' => (string) wp_parse_url( $site_url, PHP_URL_HOST ),
		'auto'   => '1',
	);
	if ( '' !== $via ) {
		$build_args['via'] = $via;
	}
	$build_url   = add_query_arg( $build_args, 'https://madeagentic.com/generate' );
	$pages       = get_pages( array( 'sort_column' => 'post_title' ) );
	$excluded    = madeagentic_ai_receptionist_excluded_pages();
	$agent_ok    = madeagentic_ai_receptionist_is_valid_agent_id( $agent_id );
	$preview_url = madeagentic_ai_receptionist_safe_madeagentic_url( get_option( MADEAGENTIC_AI_RECEPTIONIST_PREVIEW_URL_OPTION, '' ) );
	$claim_url   = madeagentic_ai_receptionist_safe_madeagentic_url( get_option( MADEAGENTIC_AI_RECEPTIONIST_CLAIM_URL_OPTION, '' ) );
	$notice      = get_transient( madeagentic_ai_receptionist_notice_key() );
	if ( false !== $notice ) {
		delete_transient( madeagentic_ai_receptionist_notice_key() );
	}

	if ( $agent_ok ) {
		madeagentic_ai_receptionist_record_connected_at();
	}

	$integrations_url = $agent_ok
		? add_query_arg(
			array(
				'agent'   => $agent_id,
				'section' => 'builder',
				'tab'     => 'integrations',
			),
			'https://madeagentic.com/dashboard'
		)
		: '';
	$billing_url      = $agent_ok
		? add_query_arg(
			array(
				'agent'   => $agent_id,
				'section' => 'billing',
			),
			'https://madeagentic.com/dashboard'
		)
		: '';
	?>
	<div class="wrap">
		<h1><?php esc_html_e( 'AI Receptionist', 'madeagentic-ai-receptionist' ); ?></h1>
		<p><?php esc_html_e( 'Put your MadeAgentic website chatbot on this site. It answers visitors, qualifies enquiries, and books Google Calendar, Outlook Calendar, Microsoft Bookings, Cal.com, or Calendly calls.', 'madeagentic-ai-receptionist' ); ?></p>

		<?php if ( is_array( $notice ) && ! empty( $notice['message'] ) ) : ?>
			<div class="notice <?php echo ( isset( $notice['type'] ) && 'success' === $notice['type'] ) ? 'notice-success' : 'notice-error'; ?> is-dismissible">
				<p><?php echo esc_html( (string) $notice['message'] ); ?></p>
			</div>
		<?php endif; ?>

		<?php if ( '' !== $claim_url ) : ?>
			<div class="notice notice-warning inline" style="margin: 16px 0; padding: 12px 14px;">
				<p style="margin: 0 0 8px;">
					<strong><?php esc_html_e( 'Preview ready: claim your chatbot (30 days free, no card).', 'madeagentic-ai-receptionist' ); ?></strong>
					<?php esc_html_e( 'This one-time claim link belongs to the site owner (also sent to your WordPress admin email when available). After 30 days it stays on Free (10 website conversations/month with MadeAgentic link, no phone) or upgrades to Core ($99/mo) or Plus ($249/mo).', 'madeagentic-ai-receptionist' ); ?>
				</p>
				<div style="display: flex; align-items: center; gap: 10px; flex-wrap: wrap;">
					<a class="button button-primary" href="<?php echo esc_url( $claim_url ); ?>" target="_blank" rel="noopener noreferrer">
						<?php esc_html_e( 'Claim your chatbot (30 days free)', 'madeagentic-ai-receptionist' ); ?>
					</a>
					<?php if ( '' !== $preview_url ) : ?>
						<a class="button" href="<?php echo esc_url( $preview_url ); ?>" target="_blank" rel="noopener noreferrer">
							<?php esc_html_e( 'Test live preview', 'madeagentic-ai-receptionist' ); ?>
						</a>
					<?php endif; ?>
					<form method="post" action="<?php echo esc_url( admin_url( 'admin-post.php' ) ); ?>" style="display: inline; margin: 0;">
						<input type="hidden" name="action" value="madeagentic_ai_receptionist_dismiss_claim" />
						<?php wp_nonce_field( 'madeagentic_ai_receptionist_dismiss_claim' ); ?>
						<button type="submit" class="button-link"><?php esc_html_e( 'I already claimed it (hide link)', 'madeagentic-ai-receptionist' ); ?></button>
					</form>
				</div>
			</div>
		<?php endif; ?>

		<h2><?php esc_html_e( 'Build my agent from this site', 'madeagentic-ai-receptionist' ); ?></h2>
		<?php $is_public_host = madeagentic_ai_receptionist_is_public_site_host( (string) wp_parse_url( home_url( '/' ), PHP_URL_HOST ) ); ?>
		<?php if ( ! $is_public_host ) : ?>
			<p><?php esc_html_e( 'This WordPress site is running on a local or Playground host. Build your agent from your live domain on MadeAgentic, then paste the ag_... Agent ID below.', 'madeagentic-ai-receptionist' ); ?></p>
			<p>
				<a class="button button-primary" href="<?php echo esc_url( $build_url ); ?>" target="_blank" rel="noopener noreferrer">
					<?php esc_html_e( 'Open MadeAgentic builder', 'madeagentic-ai-receptionist' ); ?>
				</a>
			</p>
		<?php else : ?>
			<p><?php esc_html_e( 'Create a live AI receptionist preview from your public pages with no login first, or open the builder.', 'madeagentic-ai-receptionist' ); ?></p>
			<p class="description"><?php esc_html_e( 'Clicking below sends your site URL and WordPress admin email to madeagentic.com to build the preview and email your claim link.', 'madeagentic-ai-receptionist' ); ?></p>
			<div style="display: flex; align-items: center; gap: 10px; flex-wrap: wrap; margin-bottom: 18px;">
				<form method="post" action="<?php echo esc_url( admin_url( 'admin-post.php' ) ); ?>" style="display: inline; margin: 0;">
					<input type="hidden" name="action" value="madeagentic_ai_receptionist_create_preview" />
					<?php wp_nonce_field( 'madeagentic_ai_receptionist_create_preview' ); ?>
					<button type="submit" class="button button-primary">
						<?php esc_html_e( 'Create live preview chatbot (no login)', 'madeagentic-ai-receptionist' ); ?>
					</button>
				</form>
				<a class="button" href="<?php echo esc_url( $build_url ); ?>" target="_blank" rel="noopener noreferrer">
					<?php esc_html_e( 'Open MadeAgentic builder', 'madeagentic-ai-receptionist' ); ?>
				</a>
			</div>
		<?php endif; ?>

		<form action="options.php" method="post">
			<?php settings_fields( 'madeagentic_ai_receptionist' ); ?>

			<h2><?php esc_html_e( 'Connect an agent', 'madeagentic-ai-receptionist' ); ?></h2>
			<p><label for="madeagentic-ai-receptionist-agent-id"><strong><?php esc_html_e( 'Agent ID', 'madeagentic-ai-receptionist' ); ?></strong></label></p>
			<p>
				<input
					type="text"
					class="regular-text code"
					id="madeagentic-ai-receptionist-agent-id"
					name="<?php echo esc_attr( MADEAGENTIC_AI_RECEPTIONIST_AGENT_ID_OPTION ); ?>"
					value="<?php echo esc_attr( $agent_id ); ?>"
					placeholder="ag_00000000000000000000000000000000"
					autocomplete="off"
				/>
			</p>
			<p class="description">
				<?php esc_html_e( 'Paste an existing agent ID, or the one from the builder. Find it in your MadeAgentic dashboard.', 'madeagentic-ai-receptionist' ); ?>
			</p>
			<?php if ( '' !== $agent_id && ! $agent_ok ) : ?>
				<p class="notice notice-error inline"><?php esc_html_e( 'This agent ID is not valid. It starts with ag_ and has 32 more characters.', 'madeagentic-ai-receptionist' ); ?></p>
			<?php endif; ?>

			<h2><?php esc_html_e( 'Pages without the widget', 'madeagentic-ai-receptionist' ); ?></h2>
			<p class="description"><?php esc_html_e( 'The widget shows on every page except the ones you select here.', 'madeagentic-ai-receptionist' ); ?></p>
			<?php if ( empty( $pages ) ) : ?>
				<p><?php esc_html_e( 'This site has no pages yet.', 'madeagentic-ai-receptionist' ); ?></p>
			<?php else : ?>
				<select
					multiple
					size="<?php echo esc_attr( min( 10, max( 4, count( $pages ) ) ) ); ?>"
					name="<?php echo esc_attr( MADEAGENTIC_AI_RECEPTIONIST_EXCLUDED_OPTION ); ?>[]"
					id="madeagentic-ai-receptionist-excluded-pages"
				>
					<?php foreach ( $pages as $page ) : ?>
						<option value="<?php echo esc_attr( $page->ID ); ?>" <?php selected( in_array( (int) $page->ID, $excluded, true ) ); ?>>
							<?php echo esc_html( get_the_title( $page ) ); ?>
						</option>
					<?php endforeach; ?>
				</select>
			<?php endif; ?>

			<h2><?php esc_html_e( 'Approved affiliate or partner slug (optional)', 'madeagentic-ai-receptionist' ); ?></h2>
			<p>
				<input
					type="text"
					class="regular-text code"
					id="madeagentic-ai-receptionist-via"
					name="<?php echo esc_attr( MADEAGENTIC_AI_RECEPTIONIST_VIA_OPTION ); ?>"
					value="<?php echo esc_attr( $via ); ?>"
					placeholder="your-slug"
					autocomplete="off"
				/>
			</p>
			<p class="description">
				<?php esc_html_e( 'Optional. Credits an approved MadeAgentic affiliate when you create a preview.', 'madeagentic-ai-receptionist' ); ?>
			</p>

			<?php submit_button(); ?>
		</form>

		<?php if ( $agent_ok ) : ?>
			<p>
				<?php
				printf(
					/* translators: %s: site URL. */
					esc_html__( 'The widget is connected. Open %s to see it.', 'madeagentic-ai-receptionist' ),
					'<a href="' . esc_url( $site_url ) . '" target="_blank" rel="noopener noreferrer">' . esc_html( $site_url ) . '</a>'
				);
				?>
			</p>
			<p>
				<a class="button" href="<?php echo esc_url( $integrations_url ); ?>" target="_blank" rel="noopener noreferrer">
					<?php esc_html_e( 'Connect Google Calendar, Outlook, Cal.com, or Calendly', 'madeagentic-ai-receptionist' ); ?>
				</a>
				<a class="button" href="<?php echo esc_url( $billing_url ); ?>" target="_blank" rel="noopener noreferrer">
					<?php esc_html_e( 'Add a phone number on Core ($99/mo)', 'madeagentic-ai-receptionist' ); ?>
				</a>
			</p>
		<?php endif; ?>
	</div>
	<?php
}

/**
 * Show the widget on the front end unless the page is excluded.
 *
 * @return bool
 */
function madeagentic_ai_receptionist_should_show() {
	if ( '' === madeagentic_ai_receptionist_agent_id() ) {
		return false;
	}
	if ( is_page() && in_array( (int) get_queried_object_id(), madeagentic_ai_receptionist_excluded_pages(), true ) ) {
		return false;
	}
	return true;
}

/**
 * Load the public widget script.
 */
function madeagentic_ai_receptionist_enqueue_widget() {
	if ( ! madeagentic_ai_receptionist_should_show() ) {
		return;
	}
	wp_enqueue_script(
		MADEAGENTIC_AI_RECEPTIONIST_WIDGET_HANDLE,
		'https://cdn.madeagentic.com/widget.js',
		array(),
		MADEAGENTIC_AI_RECEPTIONIST_VERSION,
		true
	);
}
add_action( 'wp_enqueue_scripts', 'madeagentic_ai_receptionist_enqueue_widget' );

/**
 * Add the agent id and API base URL the widget reads.
 *
 * @param string $tag    Script tag.
 * @param string $handle Script handle.
 * @param string $src    Script source.
 * @return string
 */
function madeagentic_ai_receptionist_script_tag( $tag, $handle, $src ) {
	if ( MADEAGENTIC_AI_RECEPTIONIST_WIDGET_HANDLE !== $handle ) {
		return $tag;
	}
	return str_replace(
		'<script ',
		'<script async data-agent-id="' . esc_attr( madeagentic_ai_receptionist_agent_id() ) . '" data-api-base-url="https://core.madeagentic.com" ',
		$tag
	);
}
add_filter( 'script_loader_tag', 'madeagentic_ai_receptionist_script_tag', 10, 3 );
