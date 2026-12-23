$web = Join-Path $PSScriptRoot "web"
$s = New-Object System.Net.HttpListener
$s.Prefixes.Add("http://localhost:8123/")
$s.Start()
Write-Host "Site: http://localhost:8123  (bu pencereyi kapatma)"
Start-Process "http://localhost:8123/"
$tur = @{".html"="text/html; charset=utf-8"; ".js"="text/javascript; charset=utf-8"; ".css"="text/css"; ".woff2"="font/woff2"; ".mp4"="video/mp4"}
while ($s.IsListening) {
  $c = $s.GetContext()
  try {
    $yol = [Uri]::UnescapeDataString($c.Request.Url.AbsolutePath).TrimStart("/")
    if ($yol -eq "") { $yol = "index.html" }
    $dosya = [IO.Path]::GetFullPath((Join-Path $web $yol))
    if ($dosya.StartsWith($web) -and (Test-Path $dosya -PathType Leaf)) {
      $b = [IO.File]::ReadAllBytes($dosya)
      $t = $tur[[IO.Path]::GetExtension($dosya)]
      if ($t) { $c.Response.ContentType = $t }
      $c.Response.OutputStream.Write($b, 0, $b.Length)
    } else { $c.Response.StatusCode = 404 }
  } catch {}
  $c.Response.Close()
}
