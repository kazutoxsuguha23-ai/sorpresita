@echo off
cd /d "%~dp0"
echo Abre en tu navegador:  http://localhost:8080   (cierra esta ventana para parar)
start "" http://localhost:8080
where py >nul 2>nul && (py -m http.server 8080 & goto :eof)
where python >nul 2>nul && (python -m http.server 8080 & goto :eof)
powershell -NoProfile -ExecutionPolicy Bypass -Command "$l=New-Object Net.HttpListener;$l.Prefixes.Add('http://localhost:8080/');$l.Start();$t=@{'.html'='text/html';'.js'='text/javascript';'.css'='text/css';'.jpg'='image/jpeg';'.png'='image/png';'.mp3'='audio/mpeg'};while($l.IsListening){$c=$l.GetContext();$p=$c.Request.Url.LocalPath;if($p -eq '/'){$p='/index.html'};$f=Join-Path (Get-Location) ($p.TrimStart('/') -replace '/','\');if((Test-Path $f -PathType Leaf)-and($f.StartsWith((Get-Location).Path))){$b=[IO.File]::ReadAllBytes($f);$e=[IO.Path]::GetExtension($f);if($t.ContainsKey($e)){$c.Response.ContentType=$t[$e]};$c.Response.OutputStream.Write($b,0,$b.Length)}else{$c.Response.StatusCode=404};$c.Response.Close()}"
