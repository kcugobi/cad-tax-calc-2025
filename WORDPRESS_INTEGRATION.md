# WordPress Integration Guide: Canadian Tax Calculator

## Overview

This guide provides step-by-step instructions for embedding the Canadian Tax Calculator into your WordPress website at **kcugobi.com**. The calculator is a fully functional, self-contained web application that can be embedded as an iframe or integrated directly into your site.

## Integration Methods

There are three primary methods to integrate the tax calculator into your WordPress site, each with different advantages depending on your technical expertise and requirements.

### Method 1: Iframe Embedding (Recommended for Most Users)

The iframe method is the simplest and most straightforward approach. It requires no modifications to your WordPress theme or plugins.

#### Steps:

1. **Access Your WordPress Dashboard**
   - Log in to your WordPress admin panel at `kcugobi.com/wp-admin`
   - Navigate to the page or post where you want to add the calculator

2. **Add a Custom HTML Block**
   - Click the **+** button to add a new block
   - Search for and select the **Custom HTML** block
   - Paste the following code into the block:

```html
<iframe 
  src="https://your-calculator-domain.com" 
  width="100%" 
  height="1200" 
  frameborder="0" 
  style="border: none; border-radius: 8px; box-shadow: 0 2px 8px rgba(0,0,0,0.1);">
</iframe>
```

3. **Replace the Domain**
   - Replace `https://your-calculator-domain.com` with the actual URL where the calculator is hosted
   - Adjust the `height` value if needed (1200px is recommended for optimal viewing)

4. **Publish the Page**
   - Click **Publish** or **Update** to save your changes
   - Visit the page to verify the calculator displays correctly

#### Advantages:
- No coding knowledge required
- Easy to update or remove
- Responsive design adapts to different screen sizes
- Isolated from your WordPress theme

#### Disadvantages:
- Slight performance overhead from loading an external iframe
- Limited customization of the calculator's appearance

---

### Method 2: Custom Page Template (Advanced Users)

For more control and better integration with your WordPress theme, you can create a custom page template.

#### Steps:

1. **Create a Custom Page Template**
   - Using an FTP client or file manager, navigate to your theme directory: `/wp-content/themes/your-theme-name/`
   - Create a new file named `page-tax-calculator.php`

2. **Add the Following Code:**

```php
<?php
/**
 * Template Name: Tax Calculator
 * Description: Custom template for the tax calculator page
 */

get_header();
?>

<div class="container">
    <div class="content-area">
        <main id="main" class="site-main">
            <article id="post-<?php the_ID(); ?>" <?php post_class(); ?>>
                <header class="entry-header">
                    <h1 class="entry-title"><?php the_title(); ?></h1>
                </header>

                <div class="entry-content">
                    <iframe 
                        src="https://your-calculator-domain.com" 
                        width="100%" 
                        height="1200" 
                        frameborder="0" 
                        style="border: none; border-radius: 8px; box-shadow: 0 2px 8px rgba(0,0,0,0.1);">
                    </iframe>
                </div>
            </article>
        </main>
    </div>
</div>

<?php
get_footer();
?>
```

3. **Create a New Page**
   - In WordPress, create a new page and title it "Tax Calculator"
   - In the page editor, look for the **Page Attributes** panel on the right
   - Under **Template**, select **Tax Calculator**
   - Publish the page

#### Advantages:
- Better integration with your WordPress theme
- Full control over page layout and styling
- Maintains consistent header and footer with your site

#### Disadvantages:
- Requires FTP/file manager access
- Requires basic PHP knowledge
- May need adjustments for different WordPress themes

---

### Method 3: Custom Plugin (For Maximum Control)

If you want the most flexibility and easier management, create a custom plugin.

#### Steps:

1. **Create a Plugin Folder**
   - Using FTP or file manager, navigate to `/wp-content/plugins/`
   - Create a new folder named `tax-calculator-embed`

2. **Create the Main Plugin File**
   - Inside the `tax-calculator-embed` folder, create a file named `tax-calculator-embed.php`
   - Add the following code:

```php
<?php
/**
 * Plugin Name: Tax Calculator Embed
 * Plugin URI: https://kcugobi.com
 * Description: Embeds the Canadian Tax Calculator into your WordPress site
 * Version: 1.0.0
 * Author: Your Name
 * License: GPL v2 or later
 */

if ( ! defined( 'ABSPATH' ) ) {
    exit;
}

// Register shortcode
add_shortcode( 'tax_calculator', 'tax_calculator_embed_shortcode' );

function tax_calculator_embed_shortcode( $atts ) {
    $atts = shortcode_atts( array(
        'url' => 'https://your-calculator-domain.com',
        'height' => '1200',
    ), $atts );

    $output = '<iframe 
        src="' . esc_url( $atts['url'] ) . '" 
        width="100%" 
        height="' . intval( $atts['height'] ) . '" 
        frameborder="0" 
        style="border: none; border-radius: 8px; box-shadow: 0 2px 8px rgba(0,0,0,0.1);">
    </iframe>';

    return $output;
}

// Add admin notice
add_action( 'admin_notices', 'tax_calculator_embed_admin_notice' );

function tax_calculator_embed_admin_notice() {
    echo '<div class="notice notice-info is-dismissible">';
    echo '<p>Use the shortcode <code>[tax_calculator]</code> to embed the tax calculator in any page or post.</p>';
    echo '</div>';
}
?>
```

3. **Activate the Plugin**
   - In WordPress, go to **Plugins** → **Installed Plugins**
   - Find **Tax Calculator Embed** and click **Activate**

4. **Use the Shortcode**
   - Edit any page or post
   - Add the shortcode: `[tax_calculator]`
   - You can customize the URL and height: `[tax_calculator url="https://your-calculator-domain.com" height="1400"]`

#### Advantages:
- Easy to manage from WordPress admin
- Can be used on multiple pages with a simple shortcode
- Easy to update or modify settings
- Best practice for WordPress development

#### Disadvantages:
- Requires creating and uploading a plugin file
- Requires basic PHP knowledge

---

## Hosting the Calculator

Before embedding the calculator, you need to host it somewhere. Here are your options:

### Option A: Use the Provided Hosted Version

If the calculator is already hosted on a server, simply use that URL in the embedding code.

### Option B: Self-Host on Your Server

1. **Download the Calculator Files**
   - Request the compiled/built version of the calculator (typically a `dist` folder)

2. **Upload to Your Server**
   - Using FTP or your hosting control panel, upload the files to a subdirectory like `/public_html/tax-calculator/`
   - Ensure the main `index.html` file is in the root of this directory

3. **Access the Calculator**
   - The calculator will be accessible at `https://kcugobi.com/tax-calculator/`

### Option C: Use a Subdomain

1. **Create a Subdomain**
   - In your hosting control panel, create a subdomain like `calculator.kcugobi.com`

2. **Upload Files**
   - Upload the calculator files to the subdomain's public directory

3. **Use in Embedding Code**
   - Reference the subdomain URL: `https://calculator.kcugobi.com`

---

## Responsive Design Considerations

The tax calculator is fully responsive and works on mobile, tablet, and desktop devices. However, consider these adjustments:

### For Mobile Optimization:

```html
<iframe 
  src="https://your-calculator-domain.com" 
  width="100%" 
  height="auto" 
  frameborder="0" 
  style="border: none; border-radius: 8px; box-shadow: 0 2px 8px rgba(0,0,0,0.1); min-height: 1200px;">
</iframe>
```

### For Full-Width Display:

```html
<div style="width: 100%; max-width: 1200px; margin: 0 auto;">
  <iframe 
    src="https://your-calculator-domain.com" 
    width="100%" 
    height="1200" 
    frameborder="0" 
    style="border: none; border-radius: 8px; box-shadow: 0 2px 8px rgba(0,0,0,0.1);">
  </iframe>
</div>
```

---

## Troubleshooting

### Calculator Not Displaying

**Problem:** The iframe shows a blank area or an error message.

**Solutions:**
- Verify the URL is correct and accessible
- Check browser console for CORS (Cross-Origin Resource Sharing) errors
- Ensure the calculator is hosted on a server with HTTPS enabled
- If hosting on a different domain, ensure CORS headers are properly configured

### Styling Issues

**Problem:** The calculator looks different than expected or doesn't match your site's design.

**Solutions:**
- The calculator has its own built-in styling and cannot be directly styled from WordPress
- Consider adjusting the iframe container styling to match your site
- Use custom CSS to adjust the surrounding container

### Performance Issues

**Problem:** The page loads slowly or the calculator is unresponsive.

**Solutions:**
- Check your server's performance and bandwidth
- Consider lazy-loading the iframe using WordPress plugins like **Lazy Load by WP Rocket**
- Optimize your WordPress site's overall performance

### Mobile Display Issues

**Problem:** The calculator doesn't display properly on mobile devices.

**Solutions:**
- Ensure the iframe height is set to at least 1200px
- Use responsive units and test on actual mobile devices
- Consider using a mobile-specific height value

---

## SEO and Analytics Considerations

### Adding Meta Tags

To improve SEO, add relevant meta tags to the page containing the calculator:

```html
<meta name="description" content="Use our free 2025 Canadian income tax calculator to estimate your federal and provincial taxes, average tax rate, and marginal tax rate.">
<meta name="keywords" content="tax calculator, Canadian taxes, income tax, 2025, Ontario, Quebec, Alberta">
```

### Tracking Calculator Usage

To track calculator usage in Google Analytics, you can add tracking code to the calculator page (outside the iframe):

```html
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

---

## Security Best Practices

1. **Use HTTPS:** Always ensure both your WordPress site and the calculator are served over HTTPS
2. **Keep WordPress Updated:** Regularly update WordPress, themes, and plugins
3. **Validate Input:** The calculator validates all inputs on the client side, but never store sensitive financial data
4. **Monitor Performance:** Regularly check server logs for suspicious activity

---

## Support and Customization

If you need additional customization or have questions about the integration:

1. **Contact Support:** Reach out to your hosting provider or a WordPress developer
2. **Documentation:** Refer to the calculator's documentation for feature details
3. **Custom Development:** For significant modifications, consider hiring a WordPress developer

---

## Summary

The Canadian Tax Calculator can be integrated into your WordPress site using one of three methods: iframe embedding (simplest), custom page templates (moderate), or a custom plugin (most flexible). Choose the method that best fits your technical expertise and requirements. The calculator is fully responsive and works seamlessly across all devices.

For the best user experience, use **Method 1 (Iframe Embedding)** unless you have specific customization needs that require one of the other approaches.
