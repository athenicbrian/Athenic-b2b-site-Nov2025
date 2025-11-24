#!/bin/bash

# Create assets directory
mkdir -p public/assets/original

# Download images - using a different approach
cd public/assets/original

# Download key images
curl -L -o logo.svg "https://cdn.prod.website-files.com/65e8b180416eea387aee6a19/65e8b57384812764831b2d66_svg-edited.svg"
curl -L -o stars-image-large.svg "https://cdn.prod.website-files.com/65e8b180416eea387aee6a19/65e8b181416eea387aee6b17_stars%20image%20large.svg"
curl -L -o banner-gradient.svg "https://cdn.prod.website-files.com/65e8b180416eea387aee6a19/65e8b181416eea387aee6bae_banner%20gradient.svg"
curl -L -o circle-group.svg "https://cdn.prod.website-files.com/65e8b180416eea387aee6a19/65e8b181416eea387aee6b18_circle%20group.svg"
curl -L -o coinbase.svg "https://cdn.prod.website-files.com/65e8b180416eea387aee6a19/65f31addb9e2d1f2c7e1fb03_Coinbase.svg"
curl -L -o arrows-icon.svg "https://cdn.prod.website-files.com/65e8b180416eea387aee6a19/65e8b181416eea387aee6ace_arrows%20icon.svg"
curl -L -o pie-chart-icon.svg "https://cdn.prod.website-files.com/65e8b180416eea387aee6a19/65e8b181416eea387aee6acf_pie%20chart%20icon.svg"
curl -L -o shield-icon.svg "https://cdn.prod.website-files.com/65e8b180416eea387aee6a19/65e8b181416eea387aee6ad0_shield%20icon.svg"
curl -L -o target-icon.svg "https://cdn.prod.website-files.com/65e8b180416eea387aee6a19/65e8b181416eea387aee6af4_target%20icon.svg"
curl -L -o user-icon.svg "https://cdn.prod.website-files.com/65e8b180416eea387aee6a19/65e8b181416eea387aee6af5_user%20icon.svg"
curl -L -o smile-icon.svg "https://cdn.prod.website-files.com/65e8b180416eea387aee6a19/65e8b181416eea387aee6af6_smile%20icon.svg"
curl -L -o woman-laptop.webp "https://cdn.prod.website-files.com/65e8b180416eea387aee6a19/65e8b181416eea387aee6b1c_a%20woman%20sitting%20at%20the%20table%20using%20a%20laptop.webp"
curl -L -o two-women-laptop.webp "https://cdn.prod.website-files.com/65e8b180416eea387aee6a19/65e8b181416eea387aee6b11_two%20women%20sitting%20at%20a%20table%20with%20a%20laptop.webp"
curl -L -o solutions-image.webp "https://cdn.prod.website-files.com/65e8b180416eea387aee6a19/65e8b181416eea387aee6abb_solutions%20image.webp"
curl -L -o author-image.webp "https://cdn.prod.website-files.com/65e8b180416eea387aee6a19/65e8b181416eea387aee6ad4_author%20image.webp"
curl -L -o young-man-laptop.webp "https://cdn.prod.website-files.com/65e8b180416eea387aee6a19/65e8b181416eea387aee6afd_young%20man%20worker%20using%20laptop%20.webp"
curl -L -o woman-image.webp "https://cdn.prod.website-files.com/65e8b180416eea387aee6a19/65e8b181416eea387aee6aff_woman%20image.webp"
curl -L -o office-image.webp "https://cdn.prod.website-files.com/65e8b180416eea387aee6a19/65e8b181416eea387aee6b1e_office%20image.webp"
curl -L -o man-image.webp "https://cdn.prod.website-files.com/65e8b180416eea387aee6a19/65e8b181416eea387aee6b1d_man%20image.webp"
curl -L -o banner-video-image.webp "https://cdn.prod.website-files.com/65e8b180416eea387aee6a19/65e8b181416eea387aee6af8_banner%20video%20image.webp"
curl -L -o cta-map-image.webp "https://cdn.prod.website-files.com/65e8b180416eea387aee6a19/65e8b181416eea387aee6b0f_cta%20map%20image.webp"
curl -L -o athenic-logo-white.svg "https://cdn.prod.website-files.com/65e8b180416eea387aee6a19/65e8b47a9bd51db53e860f2c_Athenic-primary-logo-white.svg"
curl -L -o facebook-icon.svg "https://cdn.prod.website-files.com/65e8b180416eea387aee6a19/65e8b181416eea387aee6abf_facebook%20icon.svg"
curl -L -o youtube-icon.svg "https://cdn.prod.website-files.com/65e8b180416eea387aee6a19/65e8b181416eea387aee6ac0_youtube%20icon.svg"
curl -L -o dribbble-icon.svg "https://cdn.prod.website-files.com/65e8b180416eea387aee6a19/65e8b181416eea387aee6ac1_dribbble%20icon.svg"
curl -L -o figma-icon.svg "https://cdn.prod.website-files.com/65e8b180416eea387aee6a19/65e8b181416eea387aee6ac2_figma%20icon.svg"
curl -L -o whatsapp-icon.svg "https://cdn.prod.website-files.com/65e8b180416eea387aee6a19/65e8b181416eea387aee6ac3_whatsapp%20icon.svg"

echo "Download complete!"
