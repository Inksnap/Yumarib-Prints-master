# Helper: build one review card HTML
function Get-ReviewCard($name, $date, $stars, $text) {
    $starHtml = ''
    for ($s = 1; $s -le 5; $s++) {
        if ($s -le $stars) {
            $starHtml += '<li class="list-inline-item small me-0"><i class="fas fa-star text-warning"></i></li> '
        } else {
            $starHtml += '<li class="list-inline-item small me-0"><i class="far fa-star text-warning"></i></li> '
        }
    }
    return "<!-- review Item --> <div class=""d-flex p-2 p-md-4 border rounded mb-4""> <!-- Avatar --> <a href=""#""> <div class=""avatar avatar-l me-2 me-md-4""> <img class=""avatar avatar-md rounded-circle float-start me-2"" src=""assets/products/profile-icon.jpg"" alt=""avatar"" title=""customer review avatar"" loading=""lazy""> </div> </a> <!-- Info --> <div> <div class=""d-sm-flex align-items-center justify-content-between""> <div> <h4 class=""m-0"">$name</h4> <small>$date</small><br> <ul class=""list-inline mb-0 float-start""> $starHtml</ul><br> </div> </div> <p class=""my-2"">$text</p> </div> </div> <!-- Review item END -->"
}

# Pool of 24 unique reviewers
$pool = @(
    @{ Name="Fatima Bello";       Date="March 5, 2025";     Stars=5; Text="Top quality printing. I got my order on time and it looked exactly like the design I sent. Very satisfied!" },
    @{ Name="Emmanuel Eze";       Date="January 20, 2026";  Stars=4; Text="Very professional team. The prints came out sharp and vibrant. Will definitely order again." },
    @{ Name="Adaeze Okafor";      Date="February 14, 2026"; Stars=5; Text="Amazing quality and quick turnaround. My order was ready before the deadline. Highly recommend!" },
    @{ Name="Tunde Ogundimu";     Date="April 2, 2025";     Stars=5; Text="Yumarib Prints never disappoints. Premium quality every time I order. Best in Lagos!" },
    @{ Name="Grace Nwachukwu";    Date="August 17, 2025";   Stars=4; Text="Good service. Delivery was fast and the packaging was neat and professional." },
    @{ Name="Chinedu Obiora";     Date="October 3, 2025";   Stars=5; Text="I ordered for my company event and everyone loved the quality. Very professional outfit." },
    @{ Name="Sola Akinwande";     Date="November 22, 2025"; Stars=5; Text="Best printing company I have used in Lagos. Great pricing and excellent quality." },
    @{ Name="Hauwa Danladi";      Date="February 28, 2026"; Stars=5; Text="Prompt delivery and the print quality was outstanding. My customers were really impressed." },
    @{ Name="Seun Bamidele";      Date="September 9, 2025"; Stars=4; Text="Nice quality and very affordable. The team was responsive and helpful throughout." },
    @{ Name="Nkechi Alozie";      Date="May 1, 2025";       Stars=5; Text="Fantastic work! The colors were bright and the finish was perfect. Exactly what I wanted." },
    @{ Name="Babatunde Fashola";  Date="June 18, 2025";     Stars=5; Text="Excellent service from start to finish. My order arrived on time and looked great." },
    @{ Name="Amina Yusuf";        Date="March 30, 2026";    Stars=5; Text="I was amazed by the quality. Very satisfied with my purchase. Will order more soon." },
    @{ Name="Olumide Bakare";     Date="December 5, 2025";  Stars=4; Text="Good prints and reasonable prices. Delivery was on schedule. Happy with the result." },
    @{ Name="Ngozi Ugwu";         Date="January 7, 2026";   Stars=5; Text="The team at Yumarib Prints was very helpful. Loved the final product quality." },
    @{ Name="Praise Effiong";     Date="April 15, 2026";    Stars=5; Text="Super fast delivery and top-notch quality. I will recommend Yumarib Prints to everyone." },
    @{ Name="Kelechi Nwosu";      Date="July 28, 2025";     Stars=5; Text="Very responsive team. Got my prints done within 24 hours. Superb quality too!" },
    @{ Name="Mariam Lawal";       Date="March 12, 2026";    Stars=4; Text="Quality prints at great prices. Very pleased with the result and the fast turnaround." },
    @{ Name="Sunday Obi";         Date="February 3, 2026";  Stars=5; Text="I have ordered multiple times and they always deliver excellently. Very consistent quality." },
    @{ Name="Chinonso Ibe";       Date="October 20, 2025";  Stars=5; Text="Professional prints, great packaging, fast delivery. This is a 10 out of 10 business!" },
    @{ Name="Toyin Adeyemi";      Date="November 5, 2025";  Stars=4; Text="Great quality and very helpful customer support. Will definitely use Yumarib Prints again." },
    @{ Name="Precious Eze";       Date="April 8, 2026";     Stars=5; Text="Received my order faster than expected. The quality was absolutely perfect. Very happy!" },
    @{ Name="Femi Adeleke";       Date="August 30, 2025";   Stars=5; Text="Excellent printing quality. Very professional and budget friendly. Highly recommended!" },
    @{ Name="Razaq Adebayo";      Date="July 13, 2025";     Stars=5; Text="Excellent work and budget friendly. The prints were crisp and the colours were spot on." },
    @{ Name="Michael Sunday";     Date="December 11, 2025"; Stars=5; Text="Great product, very good service and timely delivery. My go-to printing company in Lagos." }
)

# The old 2-review block to search for
$oldBlock = '<!-- Reviews --> <!-- review Item --> <div class="d-flex p-2 p-md-4 border rounded mb-4"> <!-- Avatar --> <a href="#"> <div class="avatar avatar-l me-2 me-md-4"> <img class="avatar avatar-md rounded-circle float-start me-2" src="assets/products/profile-icon.jpg" alt="avatar" title="customer review avatar" loading="lazy"> </div> </a> <!-- Info --> <div> <div class="d-sm-flex align-items-center justify-content-between"> <div> <h4 class="m-0">Razaq Adebayo</h4> <small>July 13, 2025</small><br> <ul class="list-inline mb-0 float-start"> <li class="list-inline-item small me-0"><i class="fas fa-star text-warning"></i></li> <li class="list-inline-item small me-0"><i class="fas fa-star text-warning"></i></li> <li class="list-inline-item small me-0"><i class="fas fa-star text-warning"></i></li> <li class="list-inline-item small me-0"><i class="fas fa-star text-warning"></i></li> <li class="list-inline-item small me-0"><i class="fas fa-star text-warning"></i></li> </ul><br> </div> </div> <p class="my-2">Excellent work and budget friendly.</p> </div> </div> <!-- Review item END --> <!-- review Item --> <div class="d-flex p-2 p-md-4 border rounded mb-4"> <!-- Avatar --> <a href="#"> <div class="avatar avatar-l me-2 me-md-4"> <img class="avatar avatar-md rounded-circle float-start me-2" src="assets/products/profile-icon.jpg" alt="avatar" title="customer review avatar" loading="lazy"> </div> </a> <!-- Info --> <div> <div class="d-sm-flex align-items-center justify-content-between"> <div> <h4 class="m-0">Michael Sunday</h4> <small>December 11, 2025</small><br> <ul class="list-inline mb-0 float-start"> <li class="list-inline-item small me-0"><i class="fas fa-star text-warning"></i></li> <li class="list-inline-item small me-0"><i class="fas fa-star text-warning"></i></li> <li class="list-inline-item small me-0"><i class="fas fa-star text-warning"></i></li> <li class="list-inline-item small me-0"><i class="fas fa-star text-warning"></i></li> <li class="list-inline-item small me-0"><i class="fas fa-star text-warning"></i></li> </ul><br> </div> </div> <p class="my-2">Great product, very good service and time delivery.</p> </div> </div> <!-- Review item END -->'

# Get all product pages (small files, not special pages)
$excludeFiles = @("404.html","products.html","about-yumaribprints.html","contact-us.html","index.html","home.html","home.php","index.php")
$files = Get-ChildItem -Filter "*.html" | Where-Object {
    $_.Length -lt 80000 -and $_.Name -notin $excludeFiles
} | Sort-Object Name

$updated = 0
$skipped = 0

for ($i = 0; $i -lt $files.Count; $i++) {
    $file = $files[$i]
    $content = Get-Content $file.FullName -Raw -Encoding UTF8

    if ($content -notmatch [regex]::Escape("Razaq Adebayo")) {
        $skipped++
        continue
    }

    # Pick 4 reviews rotating through the pool in groups of 4
    $startIdx = ($i * 4) % $pool.Count
    $reviewIndices = @()
    for ($r = 0; $r -lt 4; $r++) {
        $reviewIndices += ($startIdx + $r) % $pool.Count
    }

    # Build the new review block
    $newBlock = '<!-- Reviews --> '
    foreach ($ri in $reviewIndices) {
        $rev = $pool[$ri]
        $newBlock += Get-ReviewCard $rev.Name $rev.Date $rev.Stars $rev.Text
        $newBlock += ' '
    }

    $newContent = $content.Replace($oldBlock, $newBlock.TrimEnd())

    if ($newContent -ne $content) {
        Set-Content $file.FullName $newContent -Encoding UTF8 -NoNewline
        $updated++
    } else {
        $skipped++
    }
}

Write-Host "Done! Updated: $updated files | Skipped: $skipped files"
