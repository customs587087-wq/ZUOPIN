param(
  [int]$Port = 5173
)

$Root = [System.IO.Path]::GetFullPath((Join-Path $PSScriptRoot "dist"))
$Server = [System.Net.Sockets.TcpListener]::new([System.Net.IPAddress]::Parse("127.0.0.1"), $Port)

$MimeTypes = @{
  ".html" = "text/html; charset=utf-8"
  ".js" = "text/javascript; charset=utf-8"
  ".css" = "text/css; charset=utf-8"
  ".json" = "application/json; charset=utf-8"
  ".svg" = "image/svg+xml"
  ".png" = "image/png"
  ".jpg" = "image/jpeg"
  ".jpeg" = "image/jpeg"
  ".webp" = "image/webp"
  ".mp4" = "video/mp4"
  ".woff" = "font/woff"
  ".woff2" = "font/woff2"
}

function Write-Response {
  param(
    [System.Net.Sockets.NetworkStream]$Stream,
    [int]$StatusCode,
    [string]$StatusText,
    [string]$ContentType,
    [byte[]]$Body
  )

  $Header = "HTTP/1.1 $StatusCode $StatusText`r`nContent-Type: $ContentType`r`nContent-Length: $($Body.Length)`r`nConnection: close`r`n`r`n"
  $HeaderBytes = [System.Text.Encoding]::ASCII.GetBytes($Header)
  $Stream.Write($HeaderBytes, 0, $HeaderBytes.Length)
  if ($Body.Length -gt 0) {
    $Stream.Write($Body, 0, $Body.Length)
  }
}

$Server.Start()

try {
  while ($true) {
    $Client = $Server.AcceptTcpClient()
    try {
      $Stream = $Client.GetStream()
      $Reader = [System.IO.StreamReader]::new($Stream, [System.Text.Encoding]::ASCII, $false, 1024, $true)
      $RequestLine = $Reader.ReadLine()

      while (($Line = $Reader.ReadLine()) -ne $null -and $Line -ne "") {}

      if ([string]::IsNullOrWhiteSpace($RequestLine)) {
        continue
      }

      $Parts = $RequestLine.Split(" ")
      $Path = if ($Parts.Length -gt 1) { $Parts[1] } else { "/" }
      $Path = $Path.Split("?")[0].TrimStart("/")
      $Path = [Uri]::UnescapeDataString($Path)

      if ([string]::IsNullOrWhiteSpace($Path)) {
        $Path = "index.html"
      }

      $FullPath = [System.IO.Path]::GetFullPath((Join-Path $Root $Path))
      if (-not $FullPath.StartsWith($Root, [System.StringComparison]::OrdinalIgnoreCase)) {
        $Body = [System.Text.Encoding]::UTF8.GetBytes("Forbidden")
        Write-Response $Stream 403 "Forbidden" "text/plain; charset=utf-8" $Body
        continue
      }

      if (-not [System.IO.File]::Exists($FullPath)) {
        $FullPath = Join-Path $Root "index.html"
      }

      $Body = [System.IO.File]::ReadAllBytes($FullPath)
      $Extension = [System.IO.Path]::GetExtension($FullPath).ToLowerInvariant()
      $ContentType = if ($MimeTypes.ContainsKey($Extension)) { $MimeTypes[$Extension] } else { "application/octet-stream" }
      Write-Response $Stream 200 "OK" $ContentType $Body
    }
    finally {
      $Client.Close()
    }
  }
}
finally {
  $Server.Stop()
}
