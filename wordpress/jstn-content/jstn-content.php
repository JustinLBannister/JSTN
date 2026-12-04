<?php
/**
 * Plugin Name: JSTN Content
 * Description: Post types, taxonomies and fields for the headless JSTN site (Next.js front end). Everything is registered in code, so nothing needs setting up by hand.
 * Version: 0.1.0
 * Author: Justin L. Bannister
 * Requires PHP: 8.0
 * Requires Plugins: wp-graphql
 *
 * Mirrors docs/Content-Model.md in the JSTN repo. Edit the content in wp-admin; edit the model here.
 */

defined('ABSPATH') || exit;

require_once __DIR__ . '/includes/post-types.php';
