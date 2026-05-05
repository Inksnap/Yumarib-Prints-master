# Script to fix duplicate image links in product pages
param(
    [string]$Directory = "."
)

# Get all HTML files
$htmlFiles = Get-ChildItem $Directory -Filter "*.html" -File
Write-Host "Found $($htmlFiles.Count) HTML files to process" -ForegroundColor Green

# Process each HTML file
foreach ($htmlFile in $htmlFiles) {
    Write-Host "`nProcessing: $($htmlFile.Name)" -ForegroundColor Yellow
    
    $content = Get-Content $htmlFile.FullName -Raw
    $originalContent = $content
    
    # Pattern to match the problematic image structure
    # <a href="image" class="stretched-link cursor-zoom" data-glightbox data-gallery="image-popup">
    #   <img src="same-image" alt="..." title="..." loading="lazy">
    # </a>
    
    # Replace with: <img src="image" alt="..." title="..." loading="lazy" class="cursor-zoom" data-glightbox data-gallery="image-popup">
    
    $pattern = '<a href="([^"]*)" class="stretched-link cursor-zoom" data-glightbox data-gallery="image-popup">\s*<img src="\1"([^>]*)>\s*</a>'
    $replacement = '<img src="$1" class="cursor-zoom" data-glightbox data-gallery="image-popup"$2>'
    
    $content = $content -replace $pattern, $replacement
    
    # Also handle cases where href and src might be different but should be unified
    $pattern2 = '<a href="([^"]*)" class="stretched-link cursor-zoom" data-glightbox data-gallery="image-popup">\s*<img src="([^"]*)"([^>]*)>\s*</a>'
    $replacement2 = '<img src="$1" class="cursor-zoom" data-glightbox data-gallery="image-popup"$3>'
    
    $content = $content -replace $pattern2, $replacement2
    
    # Save changes if any were made
    if ($content -ne $originalContent) {
        Set-Content $htmlFile.FullName -Value $content -NoNewline
        Write-Host "  Updated: Removed duplicate links" -ForegroundColor Green
    } else {
        Write-Host "  No changes needed" -ForegroundColor Gray
    }
}

Write-Host "`nDuplicate link fixing complete!" -ForegroundColor Green
