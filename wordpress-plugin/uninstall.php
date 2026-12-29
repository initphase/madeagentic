<?php
/**
 * Remove the plugin's settings when it is deleted.
 *
 * @package MadeAgentic_AI_Receptionist
 */

defined( 'WP_UNINSTALL_PLUGIN' ) || exit;

delete_option( 'madeagentic_ai_receptionist_agent_id' );
delete_option( 'madeagentic_ai_receptionist_excluded_pages' );
delete_option( 'madeagentic_ai_receptionist_connected_at' );
delete_option( 'madeagentic_ai_receptionist_review_dismissed' );
delete_option( 'madeagentic_ai_receptionist_setup_dismissed' );
delete_option( 'madeagentic_ai_receptionist_preview_url' );
delete_option( 'madeagentic_ai_receptionist_claim_url' );
delete_option( 'madeagentic_ai_receptionist_via' );
delete_transient( 'madeagentic_activation_redirect' );
