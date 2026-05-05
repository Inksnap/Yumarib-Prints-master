# Script to fix all missing product images across all HTML files
param(
    [string]$Directory = "."
)

# Get all existing product images
$existingImages = Get-ChildItem "assets/products" -File | ForEach-Object { $_.Name.ToLower() }
Write-Host "Found $($existingImages.Count) existing product images" -ForegroundColor Green

# Get all HTML files
$htmlFiles = Get-ChildItem $Directory -Filter "*.html" -File
Write-Host "Found $($htmlFiles.Count) HTML files to check" -ForegroundColor Green

# Function to find best matching image
function Find-BestMatch {
    param([string]$missingImage)
    
    $missingBase = $missingImage -replace '\.(jpeg|jpg|png|gif)$', '' -replace '-', ' '
    $missingBase = $missingBase.ToLower()
    
    # Try exact match first
    $exactMatch = $existingImages | Where-Object { $_ -like "*$missingImage*" }
    if ($exactMatch) { return $exactMatch[0] }
    
    # Try partial match
    $partialMatches = @()
    foreach ($existing in $existingImages) {
        $existingBase = $existing -replace '\.(jpeg|jpg|png|gif)$', '' -replace '-', ' '
        if ($existingBase -like "*$missingBase*" -or $missingBase -like "*$existingBase*") {
            $partialMatches += $existing
        }
    }
    
    if ($partialMatches.Count -gt 0) {
        # Return the shortest/best match
        return ($partialMatches | Sort-Object Length | Select-Object -First 1)
    }
    
    # Fallback to any image with similar keywords
    $keywords = $missingBase -split ' ' | Where-Object { $_.Length -gt 2 }
    foreach ($keyword in $keywords) {
        $keywordMatch = $existingImages | Where-Object { $_ -like "*$keyword*" }
        if ($keywordMatch) { return $keywordMatch[0] }
    }
    
    return $null
}

# Process each HTML file
foreach ($htmlFile in $htmlFiles) {
    Write-Host "`nProcessing: $($htmlFile.Name)" -ForegroundColor Yellow
    
    $content = Get-Content $htmlFile.FullName -Raw
    
    # Find all image references
    $imagePattern = '(src|href)="assets/products/([^"]+)"'
    $matches = [regex]::Matches($content, $imagePattern)
    
    $changesMade = $false
    $content = $content -replace '(src|href)="assets/products/([^"]+)"', {
        param($match)
        $fullMatch = $match.Groups[0].Value
        $imagePath = $match.Groups[2].Value
        
        # Check if image exists
        if ($existingImages -contains $imagePath.ToLower()) {
            return $fullMatch  # Image exists, no change needed
        }
        
        # Find replacement
        $replacement = Find-BestMatch $imagePath
        if ($replacement) {
            Write-Host "  Replacing: $imagePath -> $replacement" -ForegroundColor Cyan
            $script:changesMade = $true
            return $fullMatch -replace $imagePath, $replacement
        } else {
            Write-Host "  No match found for: $imagePath" -ForegroundColor Red
            return $fullMatch
        }
    }
    
    # Save changes if any were made
    if ($changesMade) {
        Set-Content $htmlFile.FullName -Value $content -NoNewline
        Write-Host "  Updated: $($htmlFile.Name)" -ForegroundColor Green
    } else {
        Write-Host "  No changes needed" -ForegroundColor Gray
    }
}

Write-Host "`nImage fixing complete!" -ForegroundColor Green
