<?php
/**
 * Post types and taxonomies. Every one is exposed to WPGraphQL.
 *
 * project is hierarchical: a top-level project is an employer (Cox Communications),
 * and its child posts are the sub-projects, each with its own page on the site.
 */

defined('ABSPATH') || exit;

add_action('init', function () {
    $types = [
        // slug            => [singular, plural, graphql single, graphql plural, hierarchical, dashicon]
        'project'          => ['Project', 'Projects', 'project', 'projects', true, 'dashicons-portfolio'],
        'service_package'  => ['Package', 'Packages', 'servicePackage', 'servicePackages', false, 'dashicons-cart'],
        'experience'       => ['Experience', 'Experience', 'experience', 'experiences', false, 'dashicons-id'],
        'brand'            => ['Brand', 'Brands', 'brand', 'brands', false, 'dashicons-awards'],
        'testimonial'      => ['Testimonial', 'Testimonials', 'testimonial', 'testimonials', false, 'dashicons-format-quote'],
        'domain_listing'   => ['Domain', 'Domains for sale', 'domainListing', 'domainListings', false, 'dashicons-admin-site'],
    ];

    foreach ($types as $slug => [$singular, $plural, $gql_single, $gql_plural, $hierarchical, $icon]) {
        register_post_type($slug, [
            'label'               => $plural,
            'labels'              => [
                'name'          => $plural,
                'singular_name' => $singular,
                'add_new_item'  => "Add $singular",
                'edit_item'     => "Edit $singular",
            ],
            // Headless: the Next.js site renders these, so WordPress itself shows no public pages.
            'public'              => false,
            'show_ui'             => true,
            'show_in_rest'        => true,
            'show_in_graphql'     => true,
            'graphql_single_name' => $gql_single,
            'graphql_plural_name' => $gql_plural,
            'hierarchical'        => $hierarchical,
            'menu_icon'           => $icon,
            'supports'            => array_merge(['title', 'page-attributes'], $slug === 'project' ? ['thumbnail'] : []),
        ]);
    }

    register_taxonomy('brand_category', ['brand'], [
        'label'               => 'Brand categories',
        'hierarchical'        => true,
        'public'              => false,
        'show_ui'             => true,
        'show_admin_column'   => true,
        'show_in_rest'        => true,
        'show_in_graphql'     => true,
        'graphql_single_name' => 'brandCategory',
        'graphql_plural_name' => 'brandCategories',
    ]);

    // About toolbox: top-level terms are the groups (Build, Practice, Method), children are the skills.
    register_taxonomy('skill', ['experience'], [
        'label'               => 'Skills',
        'hierarchical'        => true,
        'public'              => false,
        'show_ui'             => true,
        'show_in_rest'        => true,
        'show_in_graphql'     => true,
        'graphql_single_name' => 'skill',
        'graphql_plural_name' => 'skills',
    ]);
});
